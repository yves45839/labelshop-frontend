type TerminalCandidate = {
  name?: string;
  default_code?: string;
  slug?: string;
};

// Sert à proposer une étude, jamais à certifier une compatibilité logicielle.
export function isTimeTerminal({ name = '', default_code, slug }: TerminalCandidate) {
  const terminalReference = /^DS[- ]?K1[AT]\d/i;
  return [default_code, slug].some(value => terminalReference.test(String(value ?? '').trim())) ||
    /\b(?:pointeuses?|terminal (?:de )?pointage|time (?:and |& )?attendance)\b/i.test(name);
}
