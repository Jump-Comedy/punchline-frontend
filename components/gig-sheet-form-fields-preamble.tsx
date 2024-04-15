export function GigSheetFormFieldsPreamble() {
  return (
    <>
      <p className={"mb-4"}>
        <span className={"font-bold"}>
          Showtimes, comics, pay and call times
        </span>{" "}
        will be fields that you can fill for each gig sheet. The content below
        will be present in every gig sheet. Don&apos;t worry, you&apos;ll have a
        chance to preview everything before sending anything. The
        &apos;Name&apos; field is just for your reference, it doesn&apos;t get
        sent to anyone.
      </p>
      <p className={"mb-4"}>
        You can use variables in the content by surrounding them with curly
        braces, for example, putting{" "}
        <span className={"font-bold"}>&#123;&#123;myVariable&#125;&#125;</span>{" "}
        will result in you being asked to replace{" "}
        <span className={"font-bold"}>myVariable</span> with custom text when
        generating the gig sheet for an event. Reserved variables which you{" "}
        <span className={"font-bold text-red-500"}>cannot</span> use are{" "}
        <span className={"font-bold"}>showtime, comic, pay and callTimes</span>.
      </p>
      <p className={"mb-4"}>You can use HTML in the below content as well.</p>
    </>
  );
}
