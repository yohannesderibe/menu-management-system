import StepNavigation from '../../../components/bars/StepNavigation';
import BusinessForm from '../../../components/reusable/BusinessForm';

const BusinessDetails = () => {
  const currentStep = 0; // update this with state logic later

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <StepNavigation currentStep={currentStep} />
      <BusinessForm />
    </div>
  );
};

export default BusinessDetails;
