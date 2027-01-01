import { createFileRoute } from '@tanstack/react-router';
import { PolicyPage } from '../components/policy-page';
import { pageHead } from '../lib/seo';
export const Route=createFileRoute('/shipping')({component:Shipping,head:()=>pageHead('Shipping','Shipping information for custom T-shirt requests in India.')});
function Shipping(){return <PolicyPage title="SHIPPING."><h2>Made for your address</h2><p>Provide your complete address, including city, state and PIN code, when preparing a request.</p><h2>Delivery and charges</h2><p>Serviceable locations, shipping charges, production times and estimated delivery dates will be confirmed before payment. We do not promise a delivery date in this preview.</p><h2>Order confirmation</h2><p>We will confirm price and payment on WhatsApp before printing. No online payment and no COD are offered at present. Tracking and support details will be added before orders open.</p></PolicyPage>}
