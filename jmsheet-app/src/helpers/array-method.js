/**
 * Returns the method stored on the receiver without extracting or rebinding it.
 * Callers retain the original `.call(receiver, ...args)` behaviour, including
 * throwing while reading a method from null or undefined receivers.
 */
export default function getArrayMethod(receiver, key) {
  return receiver[key];
}
