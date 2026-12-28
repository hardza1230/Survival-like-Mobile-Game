// v8.3.246 GM mode left the game, so the QA bots bring their own help: no damage taken and/or x10 damage.
// It only patches the running scene of a throwaway browser page; nothing here ships in the app.
module.exports=async(page,{god=false,dmg=false}={})=>page.evaluate(o=>{const s=window.__g.scene.getScene('Game');if(s._qaCheat)return;s._qaCheat=o;
  if(o.god)s.events.on('preupdate',()=>{if(s.player)s.player.iframe=Math.max(s.player.iframe||0,.3);});   // every hit path checks iframe first
  if(o.dmg){const st=s.startStage;s.startStage=function(...a){const r=st.apply(this,a),p=this.player;if(p&&p._qaDmg!==this._qaRun){p._qaDmg=this._qaRun;p.dmgMul=(p.dmgMul||1)*10;}return r;};
    const run=s.startRun;s.startRun=function(...a){this._qaRun=(this._qaRun||0)+1;return run.apply(this,a);};}
},{god,dmg});
