"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
exports.names = names;
exports.activeOlderThan25 = activeOlderThan25;
exports.totalAge = totalAge;
exports.groupByCity = groupByCity;
exports.byId = byId;
exports.activeNamesInPune = activeNamesInPune;
exports.users = [
    { id: 1, name: "Asha", age: 24, city: "Pune", active: true },
    { id: 2, name: "Ravi", age: 31, city: "Delhi", active: false },
    { id: 3, name: "Meena", age: 28, city: "Pune", active: true },
    { id: 4, name: "Kiran", age: 35, city: "Hyderabad", active: true },
];
// Rewrite each function body without a for loop: use map, filter or reduce.
function names(list) {
    // const result: string[] = [];
    // for (let i = 0; i < list.length; i++) result.push(list[i].name);
    console.log([].map(function (i) { return i; }), "Gnani 0---");
    return list.map(function (item) { return item.name; });
    // return result;
}
function activeOlderThan25(list) {
    var result = [];
    for (var _i = 0, list_1 = list; _i < list_1.length; _i++) {
        var u = list_1[_i];
        if (u.active && u.age > 25)
            result.push(u);
    }
    return result;
}
function totalAge(list) {
    var total = 0;
    for (var _i = 0, list_2 = list; _i < list_2.length; _i++) {
        var u = list_2[_i];
        total += u.age;
    }
    return total;
}
function groupByCity(list) {
    var result = {};
    for (var _i = 0, list_3 = list; _i < list_3.length; _i++) {
        var u = list_3[_i];
        if (!result[u.city])
            result[u.city] = [];
        result[u.city].push(u);
    }
    return result;
}
function byId(list) {
    var result = {};
    for (var _i = 0, list_4 = list; _i < list_4.length; _i++) {
        var u = list_4[_i];
        result[u.id] = u;
    }
    return result;
}
function activeNamesInPune(list) {
    throw new Error("Bonus: one chained expression");
}
