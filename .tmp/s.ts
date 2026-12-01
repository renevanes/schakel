import { nl } from '../src/content/nl';
const l = nl.lessons.find((x) => x.slug === 'de-seinlamp')!;
console.log(l.id, l.title, l.goal); l.steps.forEach((s, i) => console.log(i + 1, s.text, '||', s.why));
