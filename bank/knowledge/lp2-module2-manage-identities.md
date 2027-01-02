# AZ-104 — Module 4: Create, configure, and manage identities

Learning path: AZ-104 identities and governance  
Source: `create-configure-manage-identities`, units 2 to 12  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Users](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/2-users)
- [Restore or remove deleted users](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/4-exercise-restore-remove-deleted-users)
- [Groups](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/5-groups)
- [Device registration](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/7-configure-manage-device-registration)
- [Licences](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/8-manage-licenses)
- [Custom security attributes](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/11-create-custom-security-attributes)
- [Automatic user creation](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/12-explore-automatic-user-creation)

## Questions

**Q1.** A consultant from another company needs short-term access to Contoso's resources using her own work account. What should you create?

A. A dynamic group  
B. A synchronised user  
C. A cloud identity  
D. A guest user

**Q2.** A user's source in Entra ID shows as Windows Server AD. What type of identity is this?

A. Directory-synchronised  
B. Service principal  
C. Guest  
D. Cloud-only

**Q3.** Fabrikam must sync users from several disconnected forests with a lightweight agent. Which tool does Microsoft recommend?

A. Microsoft Entra Domain Services  
B. Microsoft Entra Connect Sync  
C. Microsoft Identity Manager  
D. Microsoft Entra Cloud Sync

**Q4.** User1 was deleted 20 days ago by mistake. What is the quickest way to get the account and its properties back?

A. Sync it again from a group  
B. Invite it back as a guest  
C. Recreate it with the same name  
D. Restore it from Deleted users

**Q5.** User2 was deleted 40 days ago. What can you do?

A. Restore it from the audit log  
B. Create a new account  
C. Restore it with a Global Administrator  
D. Restore it from Deleted users

**Q6.** A help desk lead must restore deleted users. Following least privilege, which role should you assign?

A. User Administrator  
B. Global Administrator  
C. Billing Administrator  
D. Reports Reader

**Q7.** A project team needs a shared mailbox, calendar and SharePoint site. What should you create?

A. A dynamic device group  
B. A Microsoft 365 group  
C. A custom security attribute  
D. An assigned security group

**Q8.** Everyone whose department is Marketing should join a group automatically. Which membership type should you choose?

A. Assigned  
B. Dynamic Device  
C. Dynamic User  
D. Guest User

**Q9.** What is the minimum Entra ID licence for dynamic user groups?

A. No licence  
B. Free  
C. P1  
D. P2

**Q10.** You need a group whose members are devices, added automatically by rule. Which group type must it be?

A. Security  
B. Mail-enabled  
C. Distribution  
D. Microsoft 365

**Q11.** Staff want to reach work email from their own phones without signing in to the phone with a work account. Which device state fits?

A. Hybrid Microsoft Entra joined  
B. Microsoft Entra registered  
C. On-premises domain joined  
D. Microsoft Entra joined

**Q12.** Tailwind is cloud-only and issues company-owned Windows 11 Pro laptops. Which device state fits best?

A. Microsoft Entra registered  
B. Hybrid Microsoft Entra joined  
C. Microsoft Entra joined  
D. On-premises domain joined

**Q13.** Company laptops run Win32 apps that rely on Active Directory machine authentication, and IT wants to keep Group Policy. Which state fits?

A. Not joined or registered  
B. Microsoft Entra joined  
C. Hybrid Microsoft Entra joined  
D. Microsoft Entra registered

**Q14.** Which of these devices can't be Microsoft Entra joined?

A. A Windows Server 2022 Azure VM  
B. A Windows 10 Enterprise PC  
C. A Windows 11 Pro laptop  
D. A Windows 11 Home laptop

**Q15.** User3 gets a licence only through membership of Group1. User3 then leaves Group1. What happens to the licence?

A. It's removed automatically  
B. It stays until the next renewal  
C. It moves to the group's owner  
D. It becomes a direct assignment

**Q16.** User4 is in two groups that both assign the same product licence. How many licences does User4 use?

A. Three  
B. None  
C. One  
D. Two

**Q17.** Where do you assign a licence to a group?

A. Microsoft 365 admin center  
B. Azure Policy compliance page  
C. Access control (IAM) pane  
D. Azure Monitor workspace

**Q18.** A group licence is assigned to a user with no usage location set. What does Entra ID do?

A. Assigns no licence to anyone  
B. Uses the directory's location  
C. Rejects the whole group  
D. Deletes the user's account

**Q19.** Which use of custom security attributes is NOT supported?

A. Assigning them to enterprise apps  
B. Filtering objects with them  
C. Assigning them to users  
D. Adding them to SAML token claims

**Q20.** An HR system has no SCIM endpoint, but new starters must still get accounts automatically. What should you use?

A. Self-service password reset  
B. API-driven inbound provisioning  
C. Manual bulk guest invitations  
D. Microsoft Entra registration

## Answer key

1. **D.** Guests are invited from outside the organisation. Cloud and synchronised identities are your own users, and a group isn't an account.
2. **A.** These users start in on-premises Active Directory and are synced up. Cloud-only users show Entra ID as the source, and guests show as invited.
3. **D.** Cloud Sync uses a light agent and supports disconnected forests. Connect Sync is for complex cases such as device sync, and the other two aren't the recommended sync tool.
4. **D.** Deleted users can be restored for 30 days with their properties. A recreated or invited account is a new object.
5. **B.** After 30 days the deletion is permanent, whatever role you hold. Logs record the deletion but can't undo it.
6. **A.** User Administrator can restore users. Global Administrator can too, but it's far too broad, and the others can't.
7. **B.** Microsoft 365 groups are for collaboration. Security groups control access to resources and don't come with those tools.
8. **C.** Dynamic User rules read attributes such as department. Assigned is manual, Dynamic Device looks at devices, and Guest User isn't a membership type.
9. **C.** Dynamic membership needs P1. P2 would work but is more than the minimum.
10. **A.** Dynamic device membership works only with security groups. Microsoft 365 groups support dynamic users but not devices.
11. **B.** Registered is made for personal devices. The other three need an organisational account to sign in to the device.
12. **C.** Joined suits company-owned devices in a cloud-first business. Registered is for personal devices, and hybrid or domain joined devices need on-premises AD.
13. **C.** Hybrid joined devices stay in on-premises AD and also register with Entra ID. The others lose AD machine authentication or Group Policy.
14. **D.** Home editions aren't supported. Pro, Enterprise and Windows Server 2019 or newer VMs in Azure are.
15. **A.** Group-based licensing follows membership. Joining adds the licence, and leaving removes it.
16. **C.** The same licence from several sources is consumed only once.
17. **A.** Group-based licensing is managed in the Microsoft 365 admin center. The others deal with policy, resource access and monitoring.
18. **B.** The user inherits the directory's location. Setting usage location when you create users avoids surprises.
19. **D.** They aren't supported in SAML or JWT claims. Users, enterprise apps and filtering all work.
20. **B.** A script or tool can send HR data to the provisioning API. The other options don't create staff accounts from HR data.

## Watch out

- Dynamic groups need P1, not P2. Exam questions often ask for the minimum licence.
- A deleted user can be restored for 30 days. After that, no role can bring the account back.
