import StepNavigation from '../../../components/bars/StepNavigation';
import AddressForm from '../../../components/reusable/AddressForm';

const AddressAndContact = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <StepNavigation currentStep={1} />
      <AddressForm />
    </div>
  );
};

export default AddressAndContact;
