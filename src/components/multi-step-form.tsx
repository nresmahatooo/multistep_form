import { useMultiStepForm } from '@/hooks/use-multi-step-form'
import type { StepFormData } from '@/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import {useForm} from 'react-hook-form'
import { Card, CardContent, CardHeader } from './ui/card'
import ProgressSteps from './progress-steps'
import { BillingInfoStep, PersonalInfoStep, ProfessionalInfoStep } from './steps'
import { Button } from './ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const MultiStepForm = () => {
    //custom hook
    const {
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
    } = useMultiStepForm();

    const {
        register,
        handleSubmit,
        formState: { errors },
        trigger,
        setValue,
        reset
    } = useForm<StepFormData>({
       resolver: zodResolver(getCurrentStepSchema()),
       mode: "onChange",
       defaultValues: formData
    });

    useEffect(() => {
      reset(formData);
    },[currentStep, formData, reset]);

    //onNext function
    const onNext = async(data: StepFormData) => {
      //manual validation check
      const isValid = await trigger();
      if(!isValid) return; // stop if validation fails

      console.log(data, formData);

      const updateData = {...formData, ...data};
      updateFormData(updateData);

      //merge current step data with all previous data
      if(isLastStep){
        try{
            submitForm(updateData);
        } catch(error){
          console.error("Submission Failed: ", error)
        }
      }else {
        goToNextStep();
      }
    }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 p-4'>
      <Card className='w-full max-w-2xl'>
        <CardHeader>
          <ProgressSteps currentStep={currentStep} steps={steps} />
        </CardHeader>
        <CardContent className='space-y-6'>
          {currentStep === 0 && (
            <PersonalInfoStep register={register} errors={errors} />
          )}
          {currentStep === 1 && (
            <ProfessionalInfoStep 
            register={register} 
            errors={errors} 
            setValue={setValue} //needed for select component
            />
          )}
          {currentStep === 2 && (
            <BillingInfoStep register={register} errors={errors} />
          )}

          <div className='flex justify-between pt-4'>
            <Button type='button' variant='outline' onClick={goToPreviousStep} disabled={isFirstStep}>
              <ChevronLeft className='w-4 h-4 mt-1' />
              Previous
            </Button>

            <Button type='button' onClick={handleSubmit(onNext)}>
              {isLastStep ? "Submit" : "Next"}
              {!isLastStep && <ChevronRight className='w-4 h-4 ml-1' />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default MultiStepForm

function getCurrentStepSchema(): any {
  throw new Error('Function not implemented.')
}
