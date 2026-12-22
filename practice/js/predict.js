// Predict the output first, write it in the PREDICT comment, then run:
//   node practice/js/predict.js <number>
// Score yourself: right output AND right reason.

const snippets = {
  // Immutable updates
  1() {
    const state = { user: { name: "Asha", tags: ["admin"] } };
    const next = { ...state };
    next.user.name = "Ravi";
    console.log(state.user.name);
    // PREDICT: this is shallow and deep copy concepts.
    // "Ravi", cause since this shallow copy and variable next still refers to the object ref of name object.
  },

  2() {
    const a = [{ n: 1 }];
    const b = [...a];
    b[0].n = 2;
    b.push({ n: 3 });
    console.log(a.length, a[0].n);
    // PREDICT: 1 2
    // case in shallow copy, only top level entities are copied, nested entities are still referenced through their original addresss in memeory.
    // so in here, the object is still being referred through its memory.
  },

  // Closures
  3() {
    function makeCounter() {
      let count = 0;
      return () => ++count;
    }
    const a = makeCounter();
    const b = makeCounter();
    a();
    a();
    console.log(a(), b());
    // PREDICT: 3 1
    // In closures, the inner function can still get to access the variables present outside the function even when the outer fnc is executed.
    // so in here, we are storing one closure in variable a, and we called this variable 3 times, and they all are referring to the same variabels in memoery, so its values is 3.
    // in case of b, its a new closure, so its value is 1
  },

  4() {
    for (var i = 0; i < 3; i++) setTimeout(() => console.log("var", i));
    for (let j = 0; j < 3; j++) setTimeout(() => console.log("let", j));
    // PREDICT:
    // var 3
    // var 3
    // var 3
    // let 0
    // let 1
    // let 2
    // var has function scope, let has block scope.
    // once the execution is completed for the first for loop, all the timeouts inside the macrotask queue will try to ref to i
    // i is a functional scope,and at the end of the for loop iteration the value of i willl be 3.
    // REVIEW: let creates a new j binding on every iteration; each timeout closes over its own j (0, 1, 2).
  },

  // Hoisting
  5() {
    console.log(typeof hoisted, typeof notYet);
    function hoisted() {}
    var notYet = () => {};
    // PREDICT: function undefined
    // variables declared with "var" are hoisted, and so are the function declarations as well.
    // REVIEW: hoisting differs by kind. Function declaration: hoisted with its whole body.
    // var: hoisted, starts as undefined. let/const: hoisted but unusable before their line (TDZ, throws).
  },

  // this
  6() {
    const obj = {
      name: "obj",
      regular() {
        return this?.name;
      },
      arrow: () => typeof this,
    };
    const detached = obj.regular;
    console.log(obj.regular(), detached(), obj.arrow());
    // PREDICT: obj, undefined, object
    // this inside the object methods refers to the parent object itself, and this stored from a variable will refer to global window object
    // This inside the arrow function will inherits the context which is invoking it.
    // REVIEW: regular functions get `this` at call time, in this order:
    //   new Fn() -> the new object | fn.call/apply/bind(x) -> x | obj.method() -> obj | plain fn() -> undefined (strict) or global
    // Arrow functions have no own `this`: they use the `this` of the code around where they were WRITTEN,
    // fixed forever (call/bind can't change it). Object literals don't create a `this`, so here the arrow
    // uses the `this` of snippet 6(), called as snippets[n]() -> the snippets object -> "object".
  },

  // Event loop
  7() {
    console.log(1);
    setTimeout(() => console.log(2));
    Promise.resolve().then(() => console.log(3));
    queueMicrotask(() => console.log(4));
    console.log(5);
    // PREDICT: 1 5 3 4 2
    // the execution priority of event loop is like this, normal operations > microtask queue > macrotask queue.
  },

  8() {
    async function run() {
      console.log("a");
      await null;
      console.log("b");
    }
    console.log("c");
    run();
    console.log("d");
    // PREDICT:c a d b
    // await in js, hold the execution until that particular lines completes its execution.
    // REVIEW: await pauses only the async function it is in. The rest of run() (printing b) is queued
    // as a microtask and control returns to the caller, which prints d. Then the microtask prints b.
    // await is like wrapping the rest of the function in .then().
  },

  // Promises
  9() { 
    Promise.resolve(1)
      .then((x) => x + 1)
      .then((x) => {
        throw x;
      })
      .catch((x) => x * 10)
      .then((x) => console.log(x));
    // PREDICT: 20
    // then catch chaining in promises, then chain runs when a promise resolves, and catch block when a promise rejects.
    // in here at a certain point inside the then block we are throwing this variable, catch block will catch and handles it.
    // REVIEW: .catch also returns a new promise. If its handler returns a value (20), that promise
    // resolves, so the next .then runs. The chain stays rejected only if catch throws again.
    // .catch(fn) is the same as .then(undefined, fn).
  },

  10() {
    Promise.all([1, Promise.reject("no"), 3])
      .then((values) => console.log("values", values))
      .catch((err) => console.log("caught", err));
    // PREDICT: caught, no
    // Promise.all() only resolves when all the elemtns init are resolved, if even one element rejecs, then all of them gets rejected.
  },
};

const n = process.argv[2];
if (!snippets[n]) console.log("Usage: node practice/js/predict.js <1-10>");
else snippets[n]();
