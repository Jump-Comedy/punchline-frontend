import * as React from "react";

type UnknownCountListPaginateProps = {
  offset: string;
  paginate: Function;
};
export default function UnknownCountListPaginate({
  offset,
  paginate,
}: UnknownCountListPaginateProps) {
  return (
    <>
      {offset && (
        <button
          className={"btn btn-accent"}
          onClick={() => paginate({ offset })}
        >
          Next
        </button>
      )}
    </>
  );
}
