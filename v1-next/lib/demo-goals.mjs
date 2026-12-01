export function normalizeGoal(value){if(typeof value!=='string')return null;const goal=value.trim();return goal.length>0&&goal.length<=120?goal:null;}
