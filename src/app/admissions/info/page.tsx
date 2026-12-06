import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { college, combos } from '@/data/college';

export const metadata: Metadata = { title: 'Admission Details | Milagres PU College' };

export default function AdmissionInfoPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Admission Details" intro="Admissions are open for 2027–28 for 1st PU (Class 11) in Science (PCMB, PCMC) and Commerce." />
      <CardGrid>
        <InfoCard title="Eligibility">Admission is as per the rules of the Pre-University Education Department, Government of Karnataka. For details, please contact the college office.</InfoCard>
        <InfoCard title="Documents needed">Please contact the college office for the list of documents to bring at the time of admission.</InfoCard>
        <InfoCard title="Fees">We keep a low fee structure. For the current fee details, please call the office on {college.phones[0]}.</InfoCard>
        <InfoCard title="Scholarship*">For meritorious students, with special consideration in fees and uniforms for girls. *Conditions apply.</InfoCard>
      </CardGrid>
      <CallToAction text="Fill in the admission form, or call the office on 0824-2448633 / 9902048633 / 6366215537." href={college.admissionForm} label="Open Admission Form" external />
    </div>
  );
}
