import { IntakePayload } from '@/lib/intake/schema';

interface ReviewCardProps {
  payload: IntakePayload;
}

export function ReviewCard({ payload }: ReviewCardProps) {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">Business basics</h3>
        <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
          <li>Company: {payload.business.companyName}</li>
          <li>Website: {payload.business.website || 'N/A'}</li>
          <li>Industry: {payload.business.industry}</li>
          <li>Contact: {payload.business.contactName}</li>
          <li>Email: {payload.business.contactEmail}</li>
        </ul>
      </div>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">Use case</h3>
        <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
          <li>Deployment: {payload.useCase.deployment.join(', ')}</li>
          <li>Primary intent: {payload.useCase.userIntent}</li>
          <li>Languages: {payload.useCase.languages}</li>
          <li>Success metrics: {payload.useCase.successMetrics}</li>
        </ul>
      </div>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">Brand & avatar</h3>
        <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
          <li>Adjectives: {payload.brand.adjectives.join(', ')}</li>
          <li>Voice style: {payload.brand.voiceStyle}</li>
          <li>Avatar look: {payload.brand.avatarLook}</li>
          <li>Background: {payload.brand.backgroundStyle}</li>
        </ul>
      </div>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">Knowledge sources</h3>
        <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
          <li>FAQ links: {payload.knowledge.faqLinks}</li>
          <li>Docs: {payload.knowledge.docsLinks}</li>
          <li>Product list: {payload.knowledge.productList}</li>
          <li>Policies: {payload.knowledge.policies}</li>
        </ul>
      </div>
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">Integrations & actions</h3>
        <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
          <li>Calendar: {payload.integrations.calendarProvider}</li>
          <li>CRM: {payload.integrations.crm}</li>
          <li>Messaging: {payload.integrations.messaging || 'N/A'}</li>
          <li>Actions: {payload.integrations.actions.join(', ')}</li>
        </ul>
      </div>
    </div>
  );
}
