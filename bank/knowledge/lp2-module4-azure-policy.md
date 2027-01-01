# AZ-104 — Module 6: Azure Policy initiatives

Learning path: AZ-104 identities and governance  
Source: `sovereignty-policy-initiatives`, units 2 to 6  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Cloud adoption guidance](https://learn.microsoft.com/en-us/training/modules/sovereignty-policy-initiatives/02-cloud-adoption-framework)
- [Design principles](https://learn.microsoft.com/en-us/training/modules/sovereignty-policy-initiatives/03-azure-policy-design-principles)
- [Policy resources](https://learn.microsoft.com/en-us/training/modules/sovereignty-policy-initiatives/04-azure-policy-resources)
- [Policy definitions](https://learn.microsoft.com/en-us/training/modules/sovereignty-policy-initiatives/05-azure-policy-definitions)
- [Evaluation](https://learn.microsoft.com/en-us/training/modules/sovereignty-policy-initiatives/06-azure-policies-evaluation-resources)

## Questions

**Q1.** Contoso must stop anyone creating resources outside West Europe. Which effect should the policy use?

A. modify  
B. audit  
C. deny  
D. disabled

**Q2.** New resources missing a CostCentre tag should have it added automatically. Which effect fits?

A. deny  
B. denyAction  
C. modify  
D. audit

**Q3.** You want a record of VMs that break a rule, without blocking anyone. Which effect fits?

A. audit  
B. modify  
C. append  
D. deny

**Q4.** If a resource lacks a related setting, Azure should deploy that setting for it. Which effect fits?

A. manual  
B. denyAction  
C. auditIfNotExists  
D. deployIfNotExists

**Q5.** You must block deletion of certain resources using Azure Policy. Which effect fits?

A. deny  
B. audit  
C. denyAction  
D. append

**Q6.** You have eight tagging policies and want to assign and track them as one item. What should you create?

A. An initiative  
B. A resource selector  
C. An exemption  
D. An attestation

**Q7.** You assign a deny policy for locations. VM1 already exists in a location that isn't allowed. What happens to VM1?

A. It's marked non-compliant  
B. It's deleted at the next scan  
C. It's shut down until fixed  
D. It's moved to an allowed region

**Q8.** How often does Azure Policy run its automatic full compliance scan?

A. Every 30 days  
B. Every 7 days  
C. Every 30 minutes  
D. Every 24 hours

**Q9.** Which command starts a compliance scan on demand?

A. `az policy definition update`  
B. `az policy state trigger-scan`  
C. `az policy assignment create`  
D. `az policy exemption create`

**Q10.** You want to see what a new deny policy would catch, without blocking anything yet. What should you set?

A. The definition mode to Indexed  
B. The exemption category to Waiver  
C. The policy effect to disabled  
D. enforcementMode to Disabled

**Q11.** A policy's effect is set to disabled. What happens to resources in its scope?

A. They're all marked non-compliant  
B. They aren't evaluated by that policy  
C. They're evaluated but not blocked  
D. They're remediated automatically

**Q12.** User1 has no permission to create VMs and tries to create one that also breaks a policy. What stops the request first?

A. Azure Policy  
B. The compliance scan  
C. The resource provider  
D. Azure RBAC

**Q13.** A deployIfNotExists assignment must be able to fix resources. What does the assignment need?

A. A custom domain name  
B. A managed identity  
C. A storage account key  
D. A guest user account

**Q14.** Existing resources break a modify policy. How do you bring them into line?

A. Wait for the daily scan  
B. Run a remediation task  
C. Create a policy exemption  
D. Create a new initiative

**Q15.** A rule's goal is already met by a third-party tool, so you exempt the resource. Which exemption category fits?

A. Conflicting  
B. Waiver  
C. Mitigated  
D. Protected

**Q16.** The business accepts that a resource will break a rule for the next month. Which exemption category fits?

A. Unknown  
B. Compliant  
C. Mitigated  
D. Waiver

**Q17.** Where can a policy definition be saved?

A. A virtual network or subnet  
B. A management group or subscription  
C. A storage account or key vault  
D. A resource group or resource

**Q18.** In a policy rule, two conditions must both be true. Which operator should you use?

A. allOf  
B. not  
C. anyOf  
D. exists

**Q19.** Two policies apply to the same resource, one looser and one stricter. What is the overall result?

A. The newest policy applies  
B. The looser policy applies  
C. The most restrictive outcome applies  
D. Neither of the policies applies

**Q20.** A policy is assigned to Sub1, but RG-Sandbox should be left out from the start. What should you configure on the assignment?

A. An excluded scope  
B. A parameter default value  
C. A remediation task  
D. A noncompliance message

## Answer key

1. **C.** Deny blocks the request. Audit only records it, modify changes properties, and disabled turns the policy off.
2. **C.** Modify adds or changes tags. Deny would block the resource, audit would only report it, and denyAction blocks deletions.
3. **A.** Audit logs a warning and lets the request through. The others block or change it.
4. **D.** It runs a template deployment when the related item is missing. AuditIfNotExists only reports it.
5. **C.** DenyAction currently supports blocking DELETE. Deny acts on create and update requests.
6. **A.** An initiative groups definitions. Exemptions skip evaluation, attestations record manual compliance, and selectors stage a rollout.
7. **A.** Policy doesn't remove existing resources. It flags them, and blocks new ones that break the rule.
8. **D.** The full scan runs daily. You can also start one yourself.
9. **B.** The others create an assignment, change a definition and create an exemption.
10. **D.** Resources are still evaluated, but the effect isn't applied. The disabled effect stops evaluation, so you'd learn nothing.
11. **B.** Disabled switches the rule off. Evaluating without blocking is what enforcementMode Disabled does.
12. **D.** RBAC is checked before policy. If it fails there, the policy isn't evaluated.
13. **B.** The managed identity carries out the remediation deployment.
14. **B.** Remediation fixes existing resources. The scan only reports, an initiative only groups, and an exemption skips the rule.
15. **C.** Mitigated means the intent is met another way. Waiver accepts non-compliance for now, and the others are compliance states.
16. **D.** Waiver is for temporarily accepted non-compliance. Mitigated needs another method that already meets the goal.
17. **B.** The definition location is a management group or subscription. It sets where the policy can be assigned.
18. **A.** allOf works like AND. anyOf works like OR, not inverts a result, and exists is a condition, not a logical operator.
19. **C.** Each policy is evaluated on its own, and the combined result is the most restrictive.
20. **A.** Excluded scopes leave out child containers. The others fix resources, explain failures and supply values.

## Watch out

- The module describes the `All` and `Indexed` modes in the same words. The [policy definition page](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/definition-structure-basics) says `Indexed` only evaluates resource types that support tags and location, while `All` covers every type plus resource groups and subscriptions.
- Azure RBAC controls what people can do. Azure Policy controls what resources are allowed to look like.
