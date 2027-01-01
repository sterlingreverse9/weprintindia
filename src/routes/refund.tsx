import { createFileRoute } from '@tanstack/react-router';
import { PolicyPage } from '../components/policy-page';
import { pageHead } from '../lib/seo';
export const Route=createFileRoute('/refund')({component:Refund,head:()=>pageHead('Refund policy','Information about custom print approvals, cancellations and refunds.')});
function Refund(){return <PolicyPage title="REFUND POLICY."><h2>Before printing</h2><p>Your final design, price and payment arrangements will be confirmed on WhatsApp before printing. This preview does not accept orders or payments.</p><h2>Cancellations and refunds</h2><p>Cancellation deadlines, refund eligibility and processing times are not yet finalised. These terms must be provided and agreed before payment is collected.</p><h2>A problem with your print?</h2><p>Keep your order confirmation and photographs of any issue. A customer support contact and the procedure for reporting damaged or incorrect items will be published before orders open.</p></PolicyPage>}
