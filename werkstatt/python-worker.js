// One Python worker; language changes redraw cached results without calling a solver.
const runtimeBase = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const files = {steady:"01_conduction/conduction_plane.py",unsteady:"01_conduction/unsteady_state.py",heat2d:"01_conduction/heat_transfer_2d.py",convection_no_fin:"02_convection/non_fin.py",convection_fin:"02_convection/fin.py",radiation_only:"03_radiation/radiation_only.py",radiation_convection:"03_radiation/radiation_convection.py",platte_beidseitig:"04_biot/platte_beidseitig.py",platte_einseitig:"04_biot/platte_einseitig.py",quelle_fest:"05_waermequellen/quelle_fest.py",quelle_konvektion:"05_waermequellen/quelle_konvektion.py",widerstaende:"06_waermedurchgang/widerstaende.py",hauswand:"06_waermedurchgang/hauswand.py",gleichstrom:"07_waermeuebertrager/gleichstrom.py",gegenstrom:"07_waermeuebertrager/gegenstrom.py",eps_ntu:"07_waermeuebertrager/eps_ntu.py",kreuzstrom:"07_waermeuebertrager/kreuzstrom.py",phasenwechsel:"08_kondensation/phasenwechsel.py",film:"08_kondensation/film.py",siedekurve:"08_kondensation/siedekurve.py"};
let python, initialization, executions=0,language="de",texts={},queue=Promise.resolve();
const modules = new Set(),lastExecutions=new Map();
const text=(key,...values)=>(texts[key]?.[language]||key).replace(/@@(\d+)@@/g,(_,i)=>String(values[Number(i)]??""));
async function initialize(drawing,fonts) {
  self.postMessage({type:"status",stage:"runtime",message:text("python_loading")});
  const {loadPyodide}=await import(runtimeBase+"pyodide.mjs");
  python=await loadPyodide({indexURL:runtimeBase});
  self.postMessage({type:"status",stage:"packages",message:text("packages_loading")});
  await python.loadPackage(["numpy","matplotlib"]);
  python.runPython("import types\n_wue_modules = {}\nimport sys");
  if(!drawing){const response=await fetch(new URL("drawing_language.py?v=r16-20261223",import.meta.url));if(!response.ok)throw new Error(text("python_source_missing","drawing_language.py"));drawing=await response.text();}
  python.globals.set("_wue_drawing_source",drawing);
  python.runPython("_wue_drawing = types.ModuleType('drawing_language')\nexec(compile(_wue_drawing_source, 'drawing_language.py', 'exec'), _wue_drawing.__dict__)");
  python.FS.mkdirTree('/wue_fonts');
  await Promise.all(['FiraSans-Regular.ttf','FiraSans-Italic.ttf','FiraSans-SemiBold.ttf','FiraSans-Bold.ttf','FiraMath-Regular.otf'].map(async file=>{
    const bytes=fonts?.[file]?Uint8Array.from(atob(fonts[file]),c=>c.charCodeAt(0)):new Uint8Array(await (await fetch(new URL('fonts/'+file,import.meta.url))).arrayBuffer());
    python.FS.writeFile('/wue_fonts/'+file,bytes);
  }));
  python.runPython("_wue_drawing.install_fonts('/wue_fonts')");
  return python.runPython("sys.version.split()[0]");
}
self.onmessage=({data})=>{queue=queue.then(()=>handle(data));};
async function handle(data){
  const {id,model,parameters,source,drawing,operation="calculate"}=data;
  language=data.language||"de";texts=data.texts||{};
  let phase="load";
  try {
    if(!files[model])throw new Error(text("unknown_model"));
    initialization ||= initialize(drawing,data.fonts);
    const version=await initialization;
    self.postMessage({type:"drawing-fonts",id,report:JSON.parse(python.runPython("import json\njson.dumps(_wue_drawing.font_report())"))});
    if(operation==="preload"){
      self.postMessage({type:"ready",id,operation,pythonVersion:version,executions});
      return;
    }
    phase="python";
    if(!modules.has(model)){
      let code=source;
      if(!code){const response=await fetch(new URL(files[model],import.meta.url));if(!response.ok)throw new Error(text("python_source_missing",files[model]));code=await response.text();}
      python.globals.set("_wue_source",code);python.globals.set("_wue_model",model);python.globals.set("_wue_filename",files[model]);
      await python.runPythonAsync("_module = types.ModuleType(_wue_model)\n_module.__dict__['_WUE_BROWSER'] = True\nexec(compile(_wue_source, _wue_filename, 'exec'), _module.__dict__)\n_wue_modules[_wue_model] = _module");
      modules.add(model);
    }
    self.postMessage({type:"status",id,stage:operation==="redraw"?"redraw":"compute",message:text(operation==="redraw"?"redraw":"python_calculating")});
    python.globals.set("_wue_model",model);python.globals.set("_wue_language",language);python.globals.set("_wue_labels",JSON.stringify(texts));
    python.runPython("_wue_drawing.configure(_wue_labels)");
    python.globals.set("_wue_draw_options",JSON.stringify(data.drawingOptions||{}));
    python.runPython("_wue_drawing.drawing_options(_wue_model, _wue_draw_options)");
    python.globals.set("_wue_progress",message=>{
      const value=String(message),frames=value.match(/(?:zeichnet Animation|drawing animation): (\d+)\/(\d+)/),percent=value.match(/(?:simuliert|simulating): (\d+) %/);
      self.postMessage({type:"status",id,message:value,stage:frames?'animation':'compute',current:frames?Number(frames[1]):percent?Number(percent[1]):undefined,total:frames?Number(frames[2]):percent?100:undefined});
    });
    python.globals.set("_wue_drawing_progress",(n,total)=>self.postMessage({type:"status",id,stage:"animation",current:n,total,message:text("python_drawing",n,total)}));
    python.globals.set("_wue_drawing_early", (stage, payload)=>self.postMessage(stage==="numeric"
      ? {type:"numeric-ready",id,model,operation}
      : {type:"partial-result",id,model,operation,result:JSON.parse(String(payload)),language,executions:operation==="calculate"?executions+1:lastExecutions.get(model),pythonVersion:version}));
    let result;
    if(operation==="redraw"){
      result=JSON.parse(await python.runPythonAsync("_wue_drawing.redraw(_wue_model, _wue_language, _wue_drawing_progress, _wue_drawing_early)"));
    }else{
      python.globals.set("_wue_parameters",JSON.stringify(parameters));
      result=JSON.parse(await python.runPythonAsync("_wue_drawing.begin(_wue_modules[_wue_model], _wue_model, _wue_language, _wue_drawing_progress, _wue_drawing_early)\n_wue_result = _wue_modules[_wue_model].browser_run(_wue_parameters, _wue_progress)\n_wue_drawing.finish(_wue_model, _wue_result)"));
      lastExecutions.set(model,++executions);
    }
    self.postMessage({type:"result",id,model,result,operation,language,executions:lastExecutions.get(model),pythonVersion:version});
  }catch(error){
    if(phase==="python")try{python.runPython("_wue_drawing.abort(_wue_model)");}catch{}
    self.postMessage({type:"error",id,phase,operation,message:String(error.message||error)});
    if(phase==="load")initialization=null;
  }
}
