/**
 * STEMAA set in Italiana with the historical letter-spacing (ste · m · aa).
 * Render inside an element with class "wm". The accessible name comes last so
 * the .wm nth-child(1..3) rules hit the letters.
 */
export function WordmarkLetters() {
  return (
    <>
      <span aria-hidden="true">ste</span>
      <span aria-hidden="true">m</span>
      <span aria-hidden="true">aa</span>
      <span className="sr-only">STEMAA</span>
    </>
  );
}
