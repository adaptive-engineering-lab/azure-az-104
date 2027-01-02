# AZ-104 — Module 3: Understand Microsoft Entra ID

Learning path: AZ-104 identities and governance  
Source: `understand-azure-active-directory`, units 2 to 6  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Examine Microsoft Entra ID](https://learn.microsoft.com/en-us/training/modules/understand-azure-active-directory/2-examine-azure-active-directory)
- [Compare Entra ID and AD DS](https://learn.microsoft.com/en-us/training/modules/understand-azure-active-directory/3-compare-azure-active-directory-domain-services)
- [Entra ID for cloud apps](https://learn.microsoft.com/en-us/training/modules/understand-azure-active-directory/4-examine-azure-directory-service-cloud-apps)
- [P1 and P2 plans](https://learn.microsoft.com/en-us/training/modules/understand-azure-active-directory/5-compare-azure-premium-p1-p2-plans)
- [Entra Domain Services](https://learn.microsoft.com/en-us/training/modules/understand-azure-active-directory/6-examine-azure-domain-services)

## Questions

**Q1.** Contoso is choosing between running AD DS on its own servers and using Microsoft Entra ID. What is true of Microsoft Entra ID?

A. It runs only on Windows Server machines  
B. Microsoft runs it as a managed cloud service  
C. You must patch its servers every month  
D. You deploy domain controllers to host it

**Q2.** Fabrikam has Sub1 and Sub2 and one Microsoft Entra tenant. Which statement is correct?

A. Each subscription needs its own tenant  
B. A tenant can only hold one subscription  
C. Both subscriptions can use the same tenant  
D. Sub1 can use two tenants at the same time

**Q3.** User1 exists in the tenant linked to Sub1 but can't see any resources in Sub1. What should you do?

A. Add a custom domain name to the tenant  
B. Assign User1 an Azure role on Sub1  
C. Create a second tenant for User1  
D. Move Sub1 into a different tenant

**Q4.** Northwind creates a tenant with the initial name northwind. Which default domain name does it get?

A. northwind.microsoft.com  
B. northwind.azure.com  
C. northwind.onmicrosoft.com  
D. northwind.entra.com

**Q5.** An admin wants to sort Entra ID users into organisational units, as in AD DS. What should they use in Entra ID instead?

A. Nested domains  
B. Forest trusts  
C. Groups  
D. Group Policy Objects

**Q6.** A developer needs to query Microsoft Entra ID from an app. Which method is supported?

A. Kerberos ticket requests  
B. LDAP queries on port 389  
C. NTLM challenge requests  
D. REST API calls over HTTPS

**Q7.** Which authentication protocol does AD DS mainly use but Microsoft Entra ID does not?

A. Kerberos  
B. WS-Federation  
C. OpenID Connect  
D. SAML

**Q8.** Which protocol does Microsoft Entra ID use for authorisation?

A. OAuth  
B. SAML  
C. LDAP  
D. Kerberos

**Q9.** Which object class is in the AD DS schema but missing from the Microsoft Entra ID schema?

A. Device  
B. Computer  
C. User  
D. Group

**Q10.** An application is registered in Tenant A and must also be used in Tenant B. What represents the app inside Tenant B?

A. A guest user account  
B. A service principal  
C. A custom domain name  
D. A second application object

**Q11.** Tailwind wants admins to activate privileged roles only when needed. What is the lowest Entra ID edition that includes this?

A. P2  
B. Free  
C. P1  
D. Office 365

**Q12.** Contoso needs Conditional Access based on group and location. It wants the cheapest Entra ID edition that works. Which one?

A. P2  
B. Free  
C. P1  
D. Office 365

**Q13.** You must set policies that respond to risky users and risky sign-ins. Which feature do you need?

A. Microsoft Identity Manager  
B. Microsoft Entra Connect Health  
C. Cloud App Discovery  
D. Microsoft Entra ID Protection

**Q14.** A legacy app needs Kerberos and LDAP after moving to Azure VMs. You don't want to manage domain controllers. What should you use?

A. Microsoft Entra Domain Services  
B. AD DS on two Azure VMs  
C. Microsoft Entra Application Proxy  
D. Microsoft Entra ID on its own

**Q15.** Which job disappears when you use Microsoft Entra Domain Services in place of AD DS on VMs?

A. Patching domain controllers  
B. Maintaining the application  
C. Managing user accounts  
D. Securing the virtual network

**Q16.** How is Microsoft Entra Domain Services charged?

A. Yearly, by number of domains  
B. Monthly, by number of OUs  
C. Hourly, by directory size  
D. Once, when you enable it

**Q17.** An app must add custom classes to the Active Directory schema. Why is Microsoft Entra Domain Services unsuitable?

A. It doesn't support Kerberos  
B. It can't join computers to a domain  
C. It needs a VPN to on-premises  
D. Its schema can't be extended

**Q18.** You deploy AD DS on an Azure VM. How should you set Host Cache Preference on the data disk that stores its database?

A. Read-only  
B. Read/Write  
C. Write-only  
D. None

**Q19.** Only people in Contoso's tenant should be able to open a site hosted on Azure App Service. What should you configure?

A. A custom domain name for the app  
B. Microsoft Entra authentication on the app  
C. A Group Policy Object for the site  
D. Kerberos on the App Service plan

**Q20.** A new Azure subscription is created and nothing extra is bought. Which Entra ID edition does it include?

A. None  
B. P2  
C. P1  
D. Free

## Answer key

1. **B.** Entra ID is a platform service run by Microsoft. Domain controllers, Windows Server and patching belong to AD DS.
2. **C.** One tenant can serve many subscriptions, but each subscription is associated with one tenant at a time.
3. **B.** Being in the tenant doesn't grant access to resources. Azure RBAC does. The other options don't give User1 permissions.
4. **C.** Default domains end in onmicrosoft.com. You can add your own custom domain afterwards.
5. **C.** Entra ID is flat and has no OUs, so you organise by group membership. Domains, GPOs and trusts are AD DS features.
6. **D.** Entra ID is queried through a REST API. LDAP, Kerberos and NTLM belong to AD DS.
7. **A.** Kerberos is the AD DS protocol. The other three are web protocols that Entra ID uses.
8. **A.** OAuth handles authorisation. SAML is for authentication, and LDAP and Kerberos are AD DS protocols.
9. **B.** Entra ID has a device class but no computer class. Users and groups exist in both.
10. **B.** The application object is the definition in the home tenant. Each tenant that uses the app gets a service principal, its local instance.
11. **A.** Privileged Identity Management comes with P2. The lower editions don't include it.
12. **C.** Conditional Access starts at P1. P2 also works but costs more, and Free doesn't include it.
13. **D.** ID Protection, a P2 feature, covers user and sign-in risk. The others monitor sync, link identity stores and find cloud apps.
14. **A.** Domain Services offers Kerberos, LDAP and domain join as a managed service. Entra ID alone doesn't, AD DS on VMs means managing controllers, and Application Proxy publishes web apps.
15. **A.** Microsoft looks after the domain controllers. Accounts, networks and apps are still yours.
16. **C.** It's billed per hour based on the size of your directory.
17. **D.** Microsoft controls the managed domain's schema. Kerberos and domain join are supported, and no VPN is required.
18. **D.** The AD DS database, logs and sysvol go on a data disk with caching set to None.
19. **B.** App Service can require sign-in from a chosen tenant. A domain name doesn't limit access, and Kerberos and GPOs don't apply.
20. **D.** Every new subscription includes the Free tier. P1 and P2 are paid.

## Watch out

- The module says Entra Domain Services is part of the P1 or P2 tier. The [Domain Services FAQ](https://learn.microsoft.com/en-us/entra/identity/domain-services/faqs) says it's a separate pay-as-you-go service that works with every edition, including Free.
- The module says the OU structure is flat. The [custom OU page](https://learn.microsoft.com/en-us/entra/identity/domain-services/create-ou) shows you can create custom OUs in a managed domain and apply group policy to them.
