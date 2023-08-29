import * as PIXI from "pixi.js";
import {Container} from "pixi.js";

let startMousePoint: PIXI.Point, currentMousePoint: PIXI.Point
let mainObject: any
let dragging = 0
let selection: any
export function makeRubberband(obj: any) {
    console.log("making rubberband...", obj)


    obj.on('pointerdown', onDragStart)
        .on('pointerup', onDragEnd)
        .on('pointerupoutside', onDragEnd)
        .on('pointermove', onDragMove)
    console.log("obj eve ", obj.eventNames())
    mainObject = obj
}


function onDragStart(event: PIXI.FederatedPointerEvent) {
    console.log("pointerdown on guy")
    const target = event.currentTarget as Container
    dragging = 1
    startMousePoint = event.getLocalPosition(mainObject)
/*    obj.dragPointerStart = event.getLocalPosition(mainObj)
    obj.dragObjStart = new PIXI.Point()
    obj.dragObjStart.copyFrom(obj.position)
    obj.dragGlobalStart = new PIXI.Point()
    obj.dragGlobalStart.copyFrom(event.data.global)*/
}

function onDragEnd(event: any) {
    //  event.currentTarget.interactiveChildren = true

    // const obj = event.currentTarget as DragObject
    if (!dragging) return



    //   snap(obj)

    dragging = 0

    console.log("select stuff...")

    if (selection) {

        const bounds = selection.geometry.bounds
        for (const sb of mainObject.children) {
            for (const seat of sb.children) {
                const seatPosition = seat.toGlobal(seat)
                const seatCenterX = seatPosition.x + seat.width/2
                const seatCenterY = seatPosition.y + seat.height/2
                if (seatCenterX < bounds.maxX && seatCenterX > bounds.minX &&
                    seatCenterY < bounds.maxY && seatCenterY > bounds.minY) {
                    console.log("IN " + seat.id)
                } else {
                    console.log("OUT " + seat.id)
                }
            }
        }
        mainObject.removeChild(selection)
        selection = null
    }

}

function onDragMove(event: PIXI.FederatedPointerEvent) {
    if (!dragging) return
    currentMousePoint = event.getLocalPosition(mainObject)
    const x = Math.min(startMousePoint.x, currentMousePoint.x)
    const y = Math.min(startMousePoint.y, currentMousePoint.y)
    const width = Math.max(startMousePoint.x, currentMousePoint.x) - x
    const height = Math.max(startMousePoint.y, currentMousePoint.y) - y

    if (selection) {
        mainObject.removeChild(selection)
        selection = null
    }
    selection = new PIXI.Graphics();
    selection.alpha = .2
    selection.beginFill(0xff0000);
    mainObject.addChild(selection)
    selection.drawRect(x, y, width, height);

}