# AZ-104 — Module 5: Describe the core architectural components of Azure

Learning path: AZ-104 identities and governance  
Source: `describe-core-architectural-components-of-azure`, units 3 to 6  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Azure accounts](https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/3-get-started-azure-accounts)
- [Physical infrastructure](https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure)
- [Management infrastructure](https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure)

## Questions

**Q1.** Which order runs correctly from the broadest level to the narrowest?

A. Subscription, management group, resource group, resource  
B. Management group, subscription, resource group, resource  
C. Management group, resource group, subscription, resource  
D. Resource group, subscription, management group, resource

**Q2.** VM1 is in RG1. You want VM1 to belong to RG1 and RG2 at the same time. What is the result?

A. It works if both groups share a region  
B. It works if RG2 is inside RG1  
C. It isn't possible  
D. It works for VMs but not databases

**Q3.** RG-Dev holds two VMs and a database. You delete RG-Dev. What happens?

A. The resources move to another group  
B. Only the VMs are deleted  
C. All three resources are deleted  
D. The resources stay without a group

**Q4.** A resource group was named rg-prdo by mistake. What should you do?

A. Rename the subscription it belongs to  
B. Rename the group in its settings  
C. Nest it in a correctly named group  
D. Create a new group and move the resources

**Q5.** An app must keep running if one datacentre in its region fails. What should you use?

A. Availability zones  
B. A second resource group  
C. Management groups  
D. A second subscription

**Q6.** In a region that supports availability zones, what is the minimum number of zones?

A. Two  
B. Four  
C. Three  
D. One

**Q7.** You place a VM in Zone 2 of a region. What kind of service is this?

A. Zone-redundant  
B. Zonal  
C. Sovereign  
D. Non-regional

**Q8.** A storage option copies data across zones automatically. Which category does it belong to?

A. Region-paired  
B. Non-regional  
C. Zonal  
D. Zone-redundant

**Q9.** Contoso's app must survive the loss of a whole Azure region. What should it plan for?

A. Adding another resource group  
B. Adding another availability zone  
C. Running in a second region  
D. Moving to a new subscription

**Q10.** How does Microsoft roll out planned updates to a region pair?

A. Only to the first region  
B. One region at a time  
C. Both regions at once  
D. Only when a customer asks

**Q11.** Which region is paired with a region outside its own geography?

A. Brazil South  
B. East Asia  
C. Southeast Asia  
D. West US

**Q12.** Which service doesn't ask you to choose a region?

A. Azure Virtual Machines  
B. Azure DNS  
C. Azure Storage accounts  
D. Azure Virtual Network

**Q13.** A US government agency needs an Azure environment isolated from the main one. What should it use?

A. A management group  
B. An availability zone  
C. A region pair  
D. A sovereign region

**Q14.** Who operates the Azure regions in China?

A. 21Vianet  
B. The US Department of Defense  
C. Each customer  
D. Microsoft directly

**Q15.** Finance wants separate invoices for development and production. What should you create?

A. Two region pairs  
B. Two availability zones  
C. Two resource groups  
D. Two subscriptions

**Q16.** One rule must apply to 12 subscriptions, including any added to the same place later. Where should you apply it?

A. At a management group  
B. At each resource  
C. At one of the subscriptions  
D. At each resource group

**Q17.** How many levels deep can management groups be nested, not counting the root or subscription levels?

A. Four  
B. Ten  
C. Six  
D. Three

**Q18.** How many parents can a management group have?

A. One  
B. Six  
C. No limit  
D. Two

**Q19.** What sits at the very top of the hierarchy in every Microsoft Entra tenant?

A. The default resource group  
B. The tenant root group  
C. The billing account  
D. The first subscription

**Q20.** You assign the Reader role to Group1 on management group MG1. What can Group1 read?

A. Only MG1 itself  
B. Only resource groups in MG1  
C. Only subscriptions in MG1  
D. Everything beneath MG1

## Answer key

1. **B.** Resources sit in resource groups, which sit in subscriptions, which sit in management groups.
2. **C.** A resource belongs to exactly one resource group at a time. Resource groups can't be nested either.
3. **C.** Deleting a resource group deletes everything in it.
4. **D.** Resource groups can't be renamed or nested. Check first that each resource supports being moved.
5. **A.** Zones are physically separate within a region. The other options organise resources and don't add resilience.
6. **C.** Every zone-enabled region has at least three separate zones.
7. **B.** Zonal means you pin the resource to one zone. Zone-redundant services are spread across zones for you.
8. **D.** With zone-redundant services, the platform does the copying. Zonal resources stay in the zone you choose.
9. **C.** Zones all sit in the same region, so they don't help here. Resource groups and subscriptions don't add resilience.
10. **B.** Updating one region at a time lowers the risk of both being affected.
11. **A.** Brazil South pairs with South Central US. The others pair within their own geography.
12. **B.** Azure DNS is a global service. The others are created in a region.
13. **D.** Sovereign regions are separate instances of Azure for legal or compliance needs.
14. **A.** These regions run through a partnership with 21Vianet, and Microsoft doesn't maintain the datacentres itself.
15. **D.** Each subscription gets its own invoice. Resource groups can help you track costs but share one subscription's bill.
16. **A.** Subscriptions inherit from their management group. The other levels reach too little or need repeating.
17. **C.** The limit is six levels.
18. **A.** Each management group and each subscription has a single parent.
19. **B.** All management groups and subscriptions fold up to the root group.
20. **D.** Access is inherited by every subscription, resource group and resource below.

## Watch out

- Availability zones protect you within one region. A region pair or second region protects you from losing the whole region.
- Region pairs don't mean everything fails over by itself. For many services, you must set up replication and recovery.
