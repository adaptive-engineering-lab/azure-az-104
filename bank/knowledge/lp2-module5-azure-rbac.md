# AZ-104 — Module 7: Secure your Azure resources with Azure RBAC

Learning path: AZ-104 identities and governance  
Source: `secure-azure-resources-with-rbac`, units 2 to 6  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [What is Azure RBAC?](https://learn.microsoft.com/en-us/training/modules/secure-azure-resources-with-rbac/2-rbac-overview)
- [List access](https://learn.microsoft.com/en-us/training/modules/secure-azure-resources-with-rbac/4-list-access)
- [Grant access](https://learn.microsoft.com/en-us/training/modules/secure-azure-resources-with-rbac/5-grant-access)
- [View activity logs](https://learn.microsoft.com/en-us/training/modules/secure-azure-resources-with-rbac/6-view-activity-logs)

## Questions

**Q1.** Which three things make up a role assignment?

A. Tenant, domain and resource group  
B. User, password and subscription  
C. Security principal, role definition and scope  
D. Policy, initiative and exemption

**Q2.** Group1 must create and manage all types of resources in Sub1 but not give access to others. Which role fits?

A. User Access Administrator  
B. Owner  
C. Reader  
D. Contributor

**Q3.** User1 must manage who has access to RG1 but not manage its VMs. Which role fits best?

A. Contributor  
B. User Access Administrator  
C. Virtual Machine Contributor  
D. Owner

**Q4.** An auditor must view resources in Sub1 and change nothing. Which role fits?

A. User Access Administrator  
B. Contributor  
C. Reader  
D. Owner

**Q5.** User2 needs full control of RG1, including giving others access. Which single role fits?

A. Reader  
B. Contributor  
C. Virtual Machine Contributor  
D. Owner

**Q6.** Group2 has Contributor on Sub1. Which access does Group2 have on RG5, a resource group in Sub1?

A. Contributor  
B. Owner  
C. None  
D. Reader

**Q7.** User3 has Reader on Sub1 and Contributor on RG1, which is in Sub1. What can User3 do?

A. Only view everything in Sub1  
B. Nothing, as the roles conflict  
C. Manage RG1 and view the rest of Sub1  
D. Manage everything in Sub1

**Q8.** Role A lists an operation in NotActions. User4 has Role A and also Role B, which grants that operation. There are no deny assignments. Can User4 perform it?

A. No, the two roles cancel out  
B. Only if User4 is a Global Administrator  
C. Yes, Role B grants it  
D. No, NotActions always blocks it

**Q9.** User5's role grants an operation, but a deny assignment covers it. What happens?

A. The deny assignment is ignored  
B. The operation is blocked  
C. The role is removed from User5  
D. The operation is allowed

**Q10.** User6 is a Global Administrator in Microsoft Entra ID with no Azure role assignments. What access does User6 have to VMs in Sub1 by default?

A. Contributor  
B. Reader  
C. Owner  
D. None

**Q11.** Which type of role lets someone manage users and groups in the directory?

A. A Microsoft Entra role  
B. An Azure Policy effect  
C. A resource group tag  
D. An Azure RBAC role

**Q12.** Alain has Virtual Machine Contributor on RG1. Which task does this role NOT let him do?

A. Manage the VM's virtual network  
B. Restart a VM in RG1  
C. Run commands on a VM in RG1  
D. Manage extensions on a VM in RG1

**Q13.** Where in the portal do you see and change who has access to a resource group?

A. Cost analysis  
B. Resource visualizer  
C. Activity log  
D. Access control (IAM)

**Q14.** You want to see the roles assigned to your own account. Where should you look?

A. Compliance, in Azure Policy  
B. My permissions, in the Profile menu  
C. Invoices, in Cost Management  
D. Company branding, in Entra ID

**Q15.** On RG1, the Add role assignment option is greyed out for you. What is the most likely reason?

A. RG1 has no resources in it yet  
B. You can't assign roles at that scope  
C. RG1 already has an Owner  
D. RG1 is in a different region

**Q16.** You've just assigned a role and the user still can't get in. How long can the change take to apply?

A. Up to 10 minutes  
B. Up to 7 days  
C. Up to 30 days  
D. Up to 24 hours

**Q17.** On RG1, a role assignment is marked as inherited from Sub1. Where must you remove it?

A. At Sub1  
B. At RG1  
C. On each resource in RG1  
D. In Microsoft Entra ID

**Q18.** How long are Azure Activity Log events kept by default?

A. 180 days  
B. 30 days  
C. 365 days  
D. 90 days

**Q19.** You must keep Azure role-change records for two years. What should you set up?

A. A resource lock on the activity log  
B. A diagnostic setting to a Log Analytics workspace  
C. A monthly check of the IAM pane  
D. A Reader role assignment on the subscription

**Q20.** A custom role must allow reading the data inside blobs. Which property holds that permission?

A. AssignableScopes  
B. Actions  
C. DataActions  
D. NotActions

## Answer key

1. **C.** They're the who, the what and the where.
2. **D.** Owner can also grant access, Reader can only view, and User Access Administrator only manages access.
3. **B.** It manages access only. Owner does both, and the two Contributor roles can't grant access.
4. **C.** Reader is view-only. The others can change resources or access.
5. **D.** Owner is the only one here that manages resources and delegates access.
6. **A.** Child scopes inherit roles from their parents, and the role itself doesn't change.
7. **C.** Role assignments add together. Contributor applies only in RG1, and Reader covers the rest.
8. **C.** NotActions just leaves an operation out of one role. It isn't a deny rule.
9. **B.** A deny assignment wins over a role that grants the same operation.
10. **D.** Entra roles manage the directory. Azure resources need Azure role assignments.
11. **A.** Entra roles cover directory objects. Azure RBAC roles cover Azure resources.
12. **A.** The role covers VMs, including commands and extensions, but not the network or storage account they use.
13. **D.** The IAM pane lists and manages role assignments. The activity log only shows what happened.
14. **B.** My permissions lists your own roles and their scopes.
15. **B.** You need permission to write role assignments, for example through Owner or User Access Administrator.
16. **A.** Allow up to 10 minutes, and have the user sign out and in again.
17. **A.** An inherited assignment is managed where it was created.
18. **D.** The log keeps 90 days. Older events can't be recovered later.
19. **B.** Send the log somewhere with its own retention before events expire. The others don't keep past events.
20. **C.** DataActions covers the data itself. Actions covers management tasks, NotActions leaves those out, and AssignableScopes sets where the role can be used.

## Watch out

- Contributor manages resources but can't grant access. User Access Administrator is the other way round. Owner does both.
- The Azure Activity Log keeps 90 days. Microsoft Entra audit logs are separate and keep 30 days with P1 or P2.
