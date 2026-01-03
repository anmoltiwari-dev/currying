/**
 * Currying with 5 arguments
 */

const NUM_ARGS = 5;
function sum(...args) {
  if (args.length === NUM_ARGS)
    return args.reduce((init, ele) => init + ele, 0);
  const recursiveFn = (...args2) => {
    args = args.concat(args2);
    if (args.length === NUM_ARGS)
      return args.reduce((init, ele) => init + ele, 0);
    return recursiveFn;
  };
  return recursiveFn;
}

console.log(sum(1, 2, 3, 4, 5));
console.log(sum(1, 2, 3, 4)(5));
console.log(sum(1)(2)(3)(4)(5));
