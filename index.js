"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function Ali() {
    console.log("Hey Bro");
}
// let a =  15
// console.log(a)
// this is tuple and it is fixed if we write variable like [number, string] than we should//
// assign values based on datatype//
let arr = [12, "Ali", true];
//enums // we use enum keyword and then write variable name // 
var trafficLight;
(function (trafficLight) {
    trafficLight["RED"] = "stop";
    trafficLight["YELLOW"] = "ready";
    trafficLight["GREEN"] = "go";
})(trafficLight || (trafficLight = {}));
trafficLight;
//# sourceMappingURL=index.js.map