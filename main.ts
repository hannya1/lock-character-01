import { mkdirSync, writeFileSync } from "node:fs";

const entry = `LOCK PIP(reusable):8,freckled face,gap tooth,copper curls,4-head,teal coat#1F7A72,yellow scarf,brass lantern left hand.
1 SHEET front/side/back+6 expressions=PIP_REF;anchors verbatim every prompt.
2 LOCK seed4217;PIP_REF@.8;LoRA/adapter pip-v1 or ref-only;change only action.
3 CONTINUITY coat/scarf/lit lantern always;reuse bg plates;log direction/eyeline/hand;end hold=open next.
4 TEMPLATE [anchors][action][camera CU35mm push][light dusk][style soft3D]--seed4217 NEG diff.face,extra fingers,new outfit,text,morph,flicker.
5 VOICE one profile girl8 lisp 150wpm;record <=3s lines first,cut to audio,lip-sync m/b/p closure;ambience-24dB,music at lantern lift,SFX on beats,dialogue-6dB.
6 FINISH 720p sheet-matching takes,upscale2x,interpolate24fps,deflicker/denoise,inpaint face/hands from ref,colour-match;export1080x1920 H264 16Mbps AAC48k -14LUFS.
7 FIX drift:ref.9 less motion;outfit:repeat anchors/NEG;flicker:same seed deflicker;lips:shorten resync;hands:pockets/behind lantern inpaint.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars`);
