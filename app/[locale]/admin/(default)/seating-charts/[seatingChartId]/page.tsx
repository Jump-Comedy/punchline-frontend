"use client";
import SeatingChartForm from "@components/seating-chart-form";
import { PageName } from "@components/page-name";
import * as React from "react";
import { useEffect, useState } from "react";
import { Form, Formik } from "formik";
import {
  ColumnPattern,
  CreateSeatingBlockFromDimensionsInput,
  RowPattern,
  SeatingBlock,
  SectionShape,
} from "@utils/seating-map/seating-block";
import { TextInput } from "@components/forms/text-input";
import {
  useLazyGetSeatingChartQuery,
  useUpdateSeatingChartMutation,
} from "@store/apiSlice";
import { SeatingChartContainer } from "@utils/seating-map/seating-chart-container";
import { SeatingChart } from "@models/models";
import { SelectInput } from "@components/forms/select-input";
import Image from "next/image";
import { SeatNumberGenerator } from "@utils/seating-map/seat-number-generator";
import { useErrorHandler } from "@hooks/error-handler";
import { Seat, SeatType } from "@utils/seating-map/seat";
import { RadioInput } from "@components/forms/radio-input";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { CheckboxInput } from "@components/forms/checkbox-input";

export default function Page({ params }: any) {
  const [openAddSection, setOpenAddSection] = useState(false);
  const [openAddGenericObject, setOpenAddGenericObject] = useState(false);
  const [updateSeatingChart] = useUpdateSeatingChartMutation();
  const [seatingChartContainer, setSeatingChartContainer] =
    useState<SeatingChartContainer>();
  const [seatingChart, setSeatingChart] = useState<SeatingChart>();
  const [getSeatingChart] = useLazyGetSeatingChartQuery();
  const [seat, setSeat] = useState<Seat>();
  const [seatingBlock, setSeatingBlock] = useState<SeatingBlock>();
  const [editSeatCallback, setEditSeatCallback] = useState<any>();
  const [showTextModal, setShowTextModal] = useState(false);
  const [editSeatingBlockCallback, setEditSeatingBlockCallback] =
    useState<any>();

  useEffect(() => {
    const load = async () => {
      const sc = await getSeatingChart(params.seatingChartId).unwrap();
      setSeatingChartContainer(
        new SeatingChartContainer({
          savedState: sc.content,
          showDeleteOptionOnObjects: true,
          draggable: true,
          selectable: false,
          onSeatEditHandler,
          onSeatingBlockEditHandler,
        }),
      );
      setSeatingChart(sc);
    };
    load();
  }, [params.seatingChartId]);

  const onSeatEditHandler = (seat: Seat, cb: any) => {
    setSeat(seat);
    setEditSeatCallback({ fn: cb });
  };

  const onSeatingBlockEditHandler = (seatingBlock: SeatingBlock, cb: any) => {
    setSeatingBlock(seatingBlock);
    setEditSeatingBlockCallback({ fn: cb });
  };

  const addSection = useErrorHandler(
    async (values: CreateSeatingBlockFromDimensionsInput) => {
      new SeatNumberGenerator(
        values.rowPattern,
        values.columnPattern,
        values.rows,
        values.columns,
        values.manualRowPattern,
        values.manualColumnPattern,
      );
      seatingChartContainer?.addSeatingBlock(values);
      setOpenAddSection(false);
    },
  );

  const save = useErrorHandler(
    async () => {
      const result = seatingChartContainer?.toJson();
      await updateSeatingChart({
        id: seatingChart?.id,
        name: seatingChart?.name,
        content: result,
      }).unwrap();
    },
    { successMessage: "Seating chart updated" },
  );

  if (!seatingChartContainer || !seatingChart) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          text={"Seating Charts"}
          href={"/admin/seating-charts"}
        />
        <BreadcrumbsLastItem text={`Edit ${seatingChart.name}`} />
      </BreadcrumbsWrapper>
      <PageName title={`Edit ${seatingChart.name}`} />
      <div
        className={"flex flex-col gap-2 w-full max-w-full h-full max-h-full"}
      >
        <div>
          <ul className={"mb-2 text-sm"}>
            <li>Drag a section around to where you would like it appear.</li>
            <li>Click on a seat to edit its details.</li>
            <li>Click the row label to rotate or delete a section.</li>
          </ul>
        </div>
        <div className={"flex justify-between items-center h-20 mb-4"}>
          <div className={"flex gap-x-2"}>
            <button
              className={"btn btn-accent"}
              onClick={() => setOpenAddSection(true)}
            >
              Add a Seating Section
            </button>
            <button
              className={"btn btn-accent"}
              onClick={() => setOpenAddGenericObject(true)}
            >
              Add an Object
            </button>
            <button
              className={"btn btn-accent"}
              onClick={() => setShowTextModal(true)}
            >
              Add Text
            </button>
          </div>
          <div className={"flex gap-x-2"}>
            {seatingBlock && (
              <div className={`bg-gray-200 rounded p-2`}>
                <Formik
                  onSubmit={(values: {
                    value: number;
                    rowPatternLabelSide: string;
                    circleRadius: number;
                    shape: SectionShape;
                  }) => {
                    /// asd
                  }}
                  initialValues={{
                    value: seatingBlock.angle ? seatingBlock.angle : 0,
                    rowPatternLabelSide: seatingBlock.rowPatternLabelSide,
                    circleRadius: seatingBlock.circleRadius || 30,
                    shape: seatingBlock.shape || SectionShape.RECTANGLE,
                  }}
                >
                  {(props) => (
                    <Form>
                      <div className={"flex flex-col"}>
                        <div className={"flex gap-x-2"}>
                          <div>Rotate</div>
                          <div>
                            <input
                              type="range"
                              onChange={(e) => {
                                const newAngle = parseInt(e.target.value);
                                props.setFieldValue("value", newAngle);
                                editSeatingBlockCallback.fn({
                                  action: "rotate",
                                  values: { angle: newAngle },
                                });
                              }}
                              min={-360}
                              max="360"
                              value={props.values.value}
                              className="range"
                            />
                          </div>
                        </div>
                        <div className={"flex items-center gap-x-4"}>
                          <div className={"text-sm text-gray-700 font-medium"}>
                            Shape
                          </div>
                          <div className={"flex items-center gap-x-2"}>
                            <RadioInput
                              onClick={() => {
                                props.setFieldValue(
                                  "shape",
                                  SectionShape.RECTANGLE,
                                );
                                editSeatingBlockCallback.fn({
                                  action: "setShape",
                                  values: { shape: SectionShape.RECTANGLE },
                                });
                              }}
                              checked={
                                props.values.shape === SectionShape.RECTANGLE
                              }
                              name={"shape"}
                              value={SectionShape.RECTANGLE}
                              label={"Rectangle"}
                            />
                            <RadioInput
                              onClick={() => {
                                props.setFieldValue(
                                  "shape",
                                  SectionShape.CIRCLE,
                                );
                                editSeatingBlockCallback.fn({
                                  action: "setShape",
                                  values: { shape: SectionShape.CIRCLE },
                                });
                              }}
                              checked={
                                props.values.shape === SectionShape.CIRCLE
                              }
                              name={"shape"}
                              value={SectionShape.CIRCLE}
                              label={"Circle"}
                            />
                          </div>
                        </div>
                        {props.values.shape === SectionShape.CIRCLE && (
                          <div className={"flex gap-x-2 items-center"}>
                            <div
                              className={"text-sm text-gray-700 font-medium"}
                            >
                              Circle Size
                            </div>
                            <div>
                              <input
                                type="range"
                                onChange={(e) => {
                                  const newRadius = parseInt(e.target.value);
                                  props.setFieldValue(
                                    "circleRadius",
                                    newRadius,
                                  );
                                  editSeatingBlockCallback.fn({
                                    action: "setRadius",
                                    values: { circleRadius: newRadius },
                                  });
                                }}
                                min="15"
                                max="200"
                                value={props.values.circleRadius}
                                className="range range-sm"
                              />
                            </div>
                            <span className="text-xs text-gray-500">
                              {props.values.circleRadius}px
                            </span>
                          </div>
                        )}
                        <div className={"flex items-center"}>
                          <div className={"text-sm text-gray-700 font-medium"}>
                            <div>Row Pattern Label Side</div>
                            <div className={"text-xs text-gray-500"}>
                              (changing this requires save and refresh)
                            </div>
                          </div>
                          <div className={"flex items-center"}>
                            <RadioInput
                              onClick={() => {
                                editSeatingBlockCallback.fn({
                                  action: "setLabelSide",
                                  values: { labelSide: "left" },
                                });
                              }}
                              checked={
                                props.values.rowPatternLabelSide === "left"
                              }
                              name={"rowPatternLabelSide"}
                              value="left"
                              label={"Left"}
                            />
                            <RadioInput
                              onClick={() => {
                                editSeatingBlockCallback.fn({
                                  action: "setLabelSide",
                                  values: { labelSide: "right" },
                                });
                              }}
                              checked={
                                props.values.rowPatternLabelSide === "right"
                              }
                              name={"rowPatternLabelSide"}
                              value="right"
                              label={"Right"}
                            />
                          </div>
                        </div>
                        <div className={"flex justify-end gap-x-2"}>
                          <button
                            type="button"
                            onClick={() => setSeatingBlock(undefined)}
                            className={"btn btn-ghost btn-xs"}
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => {
                              editSeatingBlockCallback.fn({ action: "delete" });
                              setSeatingBlock(undefined);
                            }}
                            className={"btn btn-error btn-xs"}
                          >
                            Delete Block
                          </button>
                        </div>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            )}
          </div>
          <button className={"btn btn-primary"} onClick={() => save()}>
            Save Changes
          </button>
        </div>
        <div className={"h-full w-full"}>
          <SeatingChartForm seatingChartContainer={seatingChartContainer} />
        </div>
      </div>
      <dialog className={`modal ${openAddSection ? "modal-open" : ""}`}>
        <div className={`modal-box`}>
          <h3 className="font-bold text-lg">Add a Section</h3>
          <Formik
            onSubmit={addSection}
            initialValues={{
              rowPatternLabelSide: "left",
              manualRowPattern: "",
              manualColumnPattern: "",
              rows: 3,
              columns: 2,
              columnPattern: ColumnPattern.NUMERIC,
              rowPattern: RowPattern.A_Z,
              label: "GA",
              seatType: SeatType.SEAT,
              shape: SectionShape.RECTANGLE,
              totalSeats: 8,
            }}
          >
            {(props) => (
              <Form>
                <div className={"w-96 mt-4"}>
                  <div className={"grid grid-cols-2 gap-4"}>
                    <div className={"col-span-2"}>
                      <TextInput
                        name={"label"}
                        label={"Section Name"}
                        placeholder={"GA"}
                      />
                    </div>
                    <div className={"col-span-2"}>
                      <SelectInput
                        name={"seatType"}
                        label={"Seat Type"}
                        options={Object.values(SeatType)}
                      />
                    </div>
                    <div className={"col-span-2"}>
                      <SelectInput
                        name={"shape"}
                        label={"Shape"}
                        options={Object.values(SectionShape)}
                      />
                    </div>
                    {props.values.shape === SectionShape.CIRCLE ? (
                      <div className={"col-span-2"}>
                        <TextInput
                          name={"totalSeats"}
                          label={"Number of Seats"}
                          type="number"
                        />
                      </div>
                    ) : (
                      <>
                        <div>
                          <TextInput name={"rows"} label={"Number of Rows"} />
                        </div>
                        <div>
                          <TextInput
                            name={"columns"}
                            label={"Number of Seats per Row"}
                          />
                        </div>
                      </>
                    )}
                  </div>
                  {props.values.shape === SectionShape.RECTANGLE && (
                    <div className={"flex flex-col"}>
                      <SelectInput
                        name={"rowPattern"}
                        label={"Row Naming Pattern"}
                        options={Object.values(RowPattern)}
                      />
                      {props.values.rowPattern === RowPattern.MANUAL && (
                        <TextInput
                          name={"manualRowPattern"}
                          label={`Row Labels: Enter ${props.values.rows} values separated by commas`}
                        />
                      )}
                      <div className={"flex gap-x-2 items-center"}>
                        <div className={"text-sm text-gray-700 font-medium"}>
                          Row Pattern Label Side
                        </div>
                        <RadioInput
                          checked={props.values.rowPatternLabelSide === "left"}
                          name={"rowPatternLabelSide"}
                          value="left"
                          label={"Left"}
                        />
                        <RadioInput
                          checked={props.values.rowPatternLabelSide === "right"}
                          name={"rowPatternLabelSide"}
                          value="right"
                          label={"Right"}
                        />
                      </div>

                      <SelectInput
                        name={"columnPattern"}
                        label={"Seat Naming Pattern"}
                        options={Object.values(ColumnPattern)}
                      />
                      {props.values.columnPattern === ColumnPattern.MANUAL && (
                        <TextInput
                          name={"manualColumnPattern"}
                          label={`Seat Labels: Enter ${props.values.columns} values separated by commas`}
                        />
                      )}
                    </div>
                  )}
                </div>
                <div className={"modal-action"}>
                  <button
                    type={"button"}
                    onClick={() => setOpenAddSection(false)}
                    className="btn btn-ghost"
                  >
                    Close
                  </button>
                  <button type={"submit"} className="btn btn-primary">
                    Add Section
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>

      <dialog className={`modal ${openAddGenericObject ? "modal-open" : ""}`}>
        <div className={`modal-box`}>
          <h3 className="font-bold text-lg">Add Object</h3>
          <p>Click on an item to add it to the seating chart.</p>
          <Formik
            onSubmit={(values: { type: string }) => {
              seatingChartContainer?.addObject({ type: values.type });
              setOpenAddGenericObject(false);
            }}
            initialValues={{ type: "" }}
          >
            {(props) => (
              <Form>
                <div className={"w-64 mt-4"}>
                  <div className={"grid grid-cols-2 gap-4 items-center"}>
                    <Image
                      onClick={() => {
                        props.values.type = "washroom";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/AcOdn9U.png"}
                      height={100}
                      width={100}
                      alt={"Washroom"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "stage";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/lNrGnmt.png"}
                      height={100}
                      width={100}
                      alt={"Stage"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "big-stage";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/LLP5yJ8.png"}
                      height={57}
                      width={200}
                      alt={"Stage"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "bar";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/nE9vUBM.png"}
                      height={100}
                      width={100}
                      alt={"Bar"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "entrance";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/dmUOZx3.png"}
                      height={100}
                      width={100}
                      alt={"Bar"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "accessible";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/5mmkGDx.png"}
                      height={50}
                      width={50}
                      alt={"Bar"}
                    />

                    <Image
                      onClick={() => {
                        props.values.type = "fire-exit";
                        props.submitForm();
                      }}
                      src={"https://i.imgur.com/owkr9CA.png"}
                      height={50}
                      width={50}
                      alt={"Bar"}
                    />
                  </div>
                </div>
                <div className={"modal-action"}>
                  <button
                    type={"button"}
                    onClick={() => setOpenAddGenericObject(false)}
                    className="btn btn-ghost"
                  >
                    Close
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>

      {seat && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <Formik
              initialValues={{
                seatNumber: seat.seatNumber,
                seatLabel: seat.seatLabel,
                rowLabel: seat.rowLabel,
                is_accessible_seating: seat.is_accessible_seating
                  ? seat.is_accessible_seating
                  : false,
              }}
              onSubmit={(values) => {
                editSeatCallback.fn({ action: "save", values });
                setSeat(undefined);
              }}
            >
              {(props) => (
                <Form>
                  <h3 className="font-bold text-lg">{seat.seatNumber}</h3>
                  <div className={"text-gray-300 text-xs"}>
                    Seat ID: {seat?.id}
                  </div>
                  <div className="py-4 flex flex-col gap-y-2">
                    <div
                      className={
                        "flex gap-y-2 flex-col bg-gray-200 rounded p-2"
                      }
                    >
                      <div>Only applicable for numeric seat numbers.</div>
                      <div className={"flex gap-x-2"}>
                        <button
                          className={"btn btn-primary btn-sm"}
                          type={"button"}
                          onClick={() => {
                            props.setFieldValue(
                              "seatLabel",
                              Number(props.values.seatLabel) + 1,
                            );
                            props.setFieldValue(
                              "seatNumber",
                              props.values.rowLabel +
                                (Number(props.values.seatLabel) + 1),
                            );
                          }}
                        >
                          Increment
                        </button>
                        <button
                          className={"btn btn-primary btn-sm"}
                          type={"button"}
                          onClick={() => {
                            props.setFieldValue(
                              "seatLabel",
                              Number(props.values.seatLabel) - 1,
                            );
                            props.setFieldValue(
                              "seatNumber",
                              props.values.rowLabel +
                                (Number(props.values.seatLabel) - 1),
                            );
                          }}
                        >
                          Decrement
                        </button>
                      </div>
                    </div>

                    <CheckboxInput
                      name={"is_accessible_seating"}
                      label={"Is Accessible?"}
                      value={true}
                      defaultChecked={props.values.is_accessible_seating}
                    />

                    <TextInput
                      name={"seatNumber"}
                      label={"Seat Number (displayed on ticket)"}
                    />
                    <TextInput
                      name={"seatLabel"}
                      label={
                        "Seat Label (displayed when user hovers over seat)"
                      }
                    />
                    <TextInput
                      name={"rowLabel"}
                      label={"Row Label (displayed when user hovers over seat)"}
                    />
                  </div>
                  <div className="modal-action flex justify-between">
                    <button
                      type={"button"}
                      onClick={() => {
                        editSeatCallback.fn({ action: "delete", seat });
                        setSeat(undefined);
                      }}
                      className="btn btn-error"
                    >
                      Delete Seat
                    </button>
                    <div className={"flex gap-x-2"}>
                      <button
                        type={"button"}
                        onClick={() => setSeat(undefined)}
                        className="btn"
                      >
                        Close
                      </button>

                      <button className="btn btn-primary">Save Seat</button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      {showTextModal && (
        <dialog className={`modal modal-open`}>
          <div className={`modal-box`}>
            <h3 className="font-bold text-lg">Add Text</h3>
            <p>Add some text to the seating chart.</p>
            <Formik
              onSubmit={(values: { text: string }) => {
                seatingChartContainer?.addObject({
                  type: "text",
                  value: values.text,
                });
                setShowTextModal(false);
              }}
              initialValues={{ text: "" }}
            >
              {(props) => (
                <Form>
                  <div className={"flex flex-col gap-y-6"}>
                    <TextInput textarea name={"text"} label={"Text"} />
                  </div>
                  <div className={"modal-action"}>
                    <button
                      className={"btn"}
                      onClick={() => setShowTextModal(false)}
                    >
                      Close
                    </button>
                    <button className={"btn btn-primary"} type={"submit"}>
                      Add Text
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}
    </>
  );
}
