/* Preflight of the existing Python workload guard; no temperature calculation.
   Keep in sync with heat_transfer_2d.py and unsteady_state.py (Fo_target and guards).
   Suggested changes are applied only after an explicit button click. */
(() => {
  'use strict';
  const policy={fourierTarget:0.24,unsteadyFourierTarget:0.49,maxTimeLevels:250000,maxPointSteps:150000000,durationStep:0.01};
  function estimate(p,model='heat2d'){
    if(!['heat2d','unsteady'].includes(model))return null;
    const oneDimensional=model==='unsteady';
    for(const key of (oneDimensional?['L','Nx','rho','cp','k','t_end']:['Lx','Ly','Nx','Ny','rho','cp','k','t_end']))if(!Number.isFinite(p[key])||p[key]<=0)return null;
    if(!Number.isInteger(p.Nx)||p.Nx<3||(!oneDimensional&&(!Number.isInteger(p.Ny)||p.Ny<3)))return null;
    const dx=(oneDimensional?p.L:p.Lx)/(p.Nx-1),diffusivity=p.k/(p.rho*p.cp);
    const dt=oneDimensional?policy.unsteadyFourierTarget*dx**2/diffusivity:policy.fourierTarget/(diffusivity*(1/dx**2+1/(p.Ly/(p.Ny-1))**2));
    const steps=Math.ceil(p.t_end/dt),points=oneDimensional?p.Nx:p.Nx*p.Ny;
    const maximumSteps=Math.min(policy.maxTimeLevels-1,Math.floor(policy.maxPointSteps/points));
    let duration=Math.min(3600,Math.floor(maximumSteps*dt/policy.durationStep)*policy.durationStep);
    // Recheck the rounded suggestion; floating point must not cross the Python guard.
    while(duration>0&&(Math.ceil(duration/dt)+1>policy.maxTimeLevels||Math.ceil(duration/dt)*points>policy.maxPointSteps))duration=Number((duration-policy.durationStep).toFixed(2));
    return {dt,steps,points,pointSteps:steps*points,allowed:steps+1<=policy.maxTimeLevels&&steps*points<=policy.maxPointSteps,maximumDuration:Number(duration.toFixed(2))};
  }
  function fitGrid(p,model='heat2d'){
    const original=estimate(p,model);if(!original)return null;
    const gridKeys=model==='unsteady'?['Nx']:['Nx','Ny'];
    if(original.allowed)return Object.fromEntries(gridKeys.map(key=>[key,p[key]]));
    const at=scale=>Object.fromEntries(gridKeys.map(key=>[key,3+Math.floor((p[key]-3)*scale)]));
    if(!estimate({...p,...at(0)},model).allowed)return null;
    let low=0,high=1;
    for(let i=0;i<48;i++){const middle=(low+high)/2;if(estimate({...p,...at(middle)},model).allowed)low=middle;else high=middle;}
    const candidate=at(low);
    return estimate({...p,...candidate},model).allowed?candidate:null;
  }
  window.WUE_WORKLOAD={estimate,fitGrid,policy:Object.freeze(policy)};
})();
