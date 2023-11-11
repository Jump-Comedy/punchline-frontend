type AutomationStepsProps = {
    automationId?: string
    step: number
}
export default function AutomationSteps({automationId, step}: AutomationStepsProps) {
    return <div className={"bordered rounded-xl text-center p-4"}><ul className="steps w-full">
        <li className={`step ${step > 0 ? 'step-primary' : ''}`}>Select Trigger</li>
        <li className={`step ${step > 1  ? 'step-primary' : ''}`}>Add Trigger Details</li>
        <li className={`step ${step > 2 ? 'step-primary' : ''}`}>Select Action</li>
        <li className={`step ${step > 3 ? 'step-primary' : ''}`}>Add Action Details</li>
        <li className={`step ${step > 4 ? 'step-primary' : ''}`}>Confirm</li>
        <li className={`step ${step > 5 ? 'step-primary' : ''}`}>Finished</li>
    </ul></div>
}