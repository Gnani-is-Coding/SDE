"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.promiseAll = promiseAll;
exports.promiseAllSettled = promiseAllSettled;
exports.promiseAny = promiseAny;
exports.promiseRace = promiseRace;
function promiseAll(values) {
    // const output = []
    return new Promise(function (res, rej) {
        var items = Array.from(values);
        var output = [];
        var count = 0;
        items.forEach(function (v, i) {
            var result = Promise.resolve(v).then(function (response) {
                output[i] = response;
                count++;
                if (count === items.length) {
                    res(output);
                }
            }).catch(function (reason) { return rej(reason); });
        });
    });
}
console.log(promiseAll(["a", "b", "c"]));
function promiseAllSettled(values) {
    return Promise.allSettled(values);
}
function promiseAny(values) {
    return Promise.any(values);
}
function promiseRace(values) {
    return Promise.race(values);
}
