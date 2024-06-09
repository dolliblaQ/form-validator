import assertString from './util/assertString';

const md5 = /^[a-f0-9]{32}$/;

export default function isMD5(str) {
  assertString(str);
  return md5.test(str);
}

# updated 2024-06-09T07:16:27
