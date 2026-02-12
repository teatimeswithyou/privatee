import { OrganizationCreateForm } from "@/features/organization/components/organization-create-form"
import { CardCompact } from "@/components/card-compact"

const SelectActiveOrganizationPath = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <CardCompact
        title="Create Organization"
        description="Create an organization to get started"
        className="w-full max-w-[420px] animate-fade-in-from-top"
        content={<OrganizationCreateForm />}
      />
    </div>
  )
}

export default SelectActiveOrganizationPath
