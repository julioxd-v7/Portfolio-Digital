import test from "node:test";
import assert from "node:assert/strict";
import { directReaction, naturalPose, reactionAllowed, autoGap, categoryAt, spontaneousLine } from "../src/components/julie/behavior.ts";
test("context and hour select a natural pose",()=>{
 assert.equal(naturalPose("inicio","sleeping"),"sleeping");
 assert.equal(naturalPose("tecnologias","afternoon"),"coding");
 assert.equal(naturalPose("projetos","morning"),"pointing");
});
test("repeated clicks escalate and daytime interruptions wait for direct reactions",()=>{
 assert.equal(directReaction(6,"morning","inicio").pose,"annoyed");
 assert.equal(directReaction(1,"sleeping","inicio").pose,"wakingUp");
 assert.equal(reactionAllowed(120,180,false),false);
 assert.equal(reactionAllowed(120,180,true),true);
 assert.ok(autoGap>=45000);
});

test("spontaneous choices follow the six reference weights before contextual suppression",()=>{
 const counts={};
 for(let i=0;i<100;i++){const c=categoryAt(i);counts[c]=(counts[c]||0)+1;}
 assert.deepEqual(counts,{silent:55,tech:15,credit:10,humor:10,scene:8,surf:2});
 assert.equal(spontaneousLine("credit","fim",{pose:"goodbye",line:"Tchau!"}),"");
 assert.equal(spontaneousLine("silent","inicio",{pose:"calling",line:"Oi!"}),"");
 assert.equal(autoGap,60000);
});
