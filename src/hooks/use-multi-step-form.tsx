import { billingInfoSchema, personalInfoSchema, professionalInfoSchema, type Step, type StepFormData } from "@/types";
import { Briefcase, CreditCard, User } from "lucide-react";
import { useState } from "react";

const stepSchema = [
    personalInfoSchema,
    professionalInfoSchema,
    billingInfoSchema
];

export const steps:Step[] = [
    {id: "personal", name: "Personal Info", icon: User},
    {id: "professional", name: "Professional Info", icon: Briefcase},
    {id: "Billing", name: "Billing Info", icon: CreditCard}
]

export function useMultiStepForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<Partial<StepFormData>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;

    // return the schema for the current step
    const getCurrentStepSchema = () => stepSchema[currentStep];

    //go to next step
    const goToNextStep = () => {
        if(!isLastStep) setCurrentStep((prev) => prev + 1);
    }

    //go to previous step
    const goToPreviousStep = () => {
        if(!isFirstStep) setCurrentStep((prev) => prev - 1);
    }

    //merge and update form data
    const updateFormData = (newData: Partial<StepFormData>) => {
        setFormData((prev) => ({...prev, ...newData}));
    };

    //handle final submission
    const submitForm = (data: StepFormData) =>{
        console.log("Final Submitted Data: ", data);
        setIsSubmitted(true);
    };

    //reset the form entirely
    const resetForm = () => {
        setFormData({});
        setCurrentStep(0);
        setIsSubmitted(false);
    };

    return {
        currentStep,
        formData,
        isFirstStep,
        isLastStep,
        isSubmitted,
        steps,

        goToNextStep,
        goToPreviousStep,
        updateFormData,
        submitForm,
        resetForm,
        getCurrentStepSchema
    };

}