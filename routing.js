function gate({usd,state,funds,intake}){
 if(usd<200||state!=='open'||funds!=='cash'||intake==='selected')return 'skip';
 if(intake==='accepting')return 'review';
 return null;
}
if (typeof module !== 'undefined') module.exports = gate;
