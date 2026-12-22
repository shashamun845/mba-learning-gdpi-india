import Link from "next/link";
export default function NotFound() {
  return <><h1 className="text-4xl">That page is not on the map</h1><p className="mt-2 text-lg"><Link className="text-link underline underline-offset-4" href="/">Go back to the map</Link> and pick a state.</p></>;
}
