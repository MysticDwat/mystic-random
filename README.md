# MysticRandom (WIP - NOT PUBLISHED)
A Javascript/Typescript package that implements various random functions. Do not use this if you require cryptographic random functions or tested high-quality PRNGs. This is a personal project to learn more about PRNGs and create custom functions for personal projects. 

## Quickstart
To install the MysticRandom package, please run the below npm command:
```
npm install mystic-random
```
In your Javascript or Typescript file, import the Random class and create a new Random object. You can now call random functions with the default PRNG settings.
```javascript
i
`mport { Random } from "";

const r = new Random();
console.log(r.random());

// output: 0.07599441427737474``