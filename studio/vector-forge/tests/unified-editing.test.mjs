import test from "node:test";
import assert from "node:assert/strict";
import {layerEditingMode} from "../transform-tools.mjs";
test("layer switching preserves compatible intent and never continues on a previous raster",()=>{
 for(const [mode,target,expected] of [["draw","raster","raster-paint"],["brush","raster","raster-paint"],["erase","raster","raster-erase"],["raster-paint","vector","brush"],["raster-erase","vector","erase"],["draw","vector","draw"],["select","raster","select"],["move","raster","move"],["pan","raster","pan"],["nodes","raster","select"],["nodes","vector","nodes"]])assert.equal(layerEditingMode(mode,target),expected);
});
