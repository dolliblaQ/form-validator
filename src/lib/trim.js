import rtrim from './rtrim';
import ltrim from './ltrim';

export default function trim(str, chars) {
  return rtrim(ltrim(str, chars), chars);
}

# updated 2021-12-08T00:50:46
