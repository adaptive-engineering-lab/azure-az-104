# AZ-104 — Module 8: Microsoft Entra self-service password reset

Learning path: AZ-104 identities and governance  
Source: `allow-users-reset-their-password`, units 2 to 5  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [What is self-service password reset?](https://learn.microsoft.com/en-us/training/modules/allow-users-reset-their-password/2-self-service-password-reset)
- [Implement it](https://learn.microsoft.com/en-us/training/modules/allow-users-reset-their-password/3-implement-azure-ad-self-service-password-reset)
- [Exercise: set it up](https://learn.microsoft.com/en-us/training/modules/allow-users-reset-their-password/4-exercise-set-up-self-service-password-reset)

## Questions

**Q1.** Contoso uses only Entra ID licences. Cloud-only users must be able to reset forgotten passwords themselves. What is the minimum edition?

A. None needed  
B. P2  
C. P1  
D. Free

**Q2.** A cloud-only user is signed in and wants to change a password they still remember. Which edition of Entra ID is enough?

A. P2 with Domain Services  
B. P1 at least  
C. P2 at least  
D. Free

**Q3.** You want 20 marketing users to trial self-service password reset. How should you configure it?

A. Set it to Selected and choose their group  
B. Set it to None and assign each a role  
C. Set it to Selected and choose a resource group  
D. Set it to All and email the 20 users

**Q4.** What is the default value of the Self-service password reset enabled property?

A. All  
B. Trial  
C. None  
D. Selected

**Q5.** The trial went well and everyone should now have self-service password reset. Which value should you choose?

A. None  
B. All  
C. Default  
D. Selected

**Q6.** You require two authentication methods for a reset. When is a user counted as registered?

A. After being added to the group  
B. After registering one method  
C. After first signing in  
D. After registering two methods

**Q7.** You require one method for users. How many must an administrator account use to reset its password?

A. One  
B. Two  
C. None  
D. Three

**Q8.** Which method can't an administrator account use for self-service password reset?

A. Email  
B. Mobile phone  
C. Authenticator app code  
D. Security questions

**Q9.** A user registers an email address for password reset. What must be true of that address?

A. It uses the tenant's default domain  
B. It matches their sign-in name  
C. It's outside Azure and Microsoft 365  
D. It belongs to an administrator

**Q10.** Why does the module advise against using the mobile phone method?

A. It only works for admins  
B. Text messages can be faked  
C. It needs a P2 licence  
D. It doesn't work abroad

**Q11.** Fabrikam syncs users from on-premises AD. Passwords reset in the cloud must also change on-premises. What do you need?

A. Azure Policy  
B. Company branding  
C. A dynamic group  
D. Password writeback

**Q12.** After a merger, users sit in a separate, disconnected domain and need password writeback. Which option suits them?

A. Microsoft Entra registration  
B. Microsoft Entra Domain Services  
C. Microsoft Entra Connect cloud sync  
D. Microsoft Entra ID Protection

**Q13.** All administrators should be told when another administrator resets their password. Which page has this setting?

A. Notifications  
B. Registration  
C. Customization  
D. Properties

**Q14.** Users should be asked to register for password reset the next time they sign in. Which page has this setting?

A. Notifications  
B. Registration  
C. Properties  
D. Customization

**Q15.** You want the reset page to show your own help desk link. Which page has this setting?

A. Registration  
B. Customization  
C. Notifications  
D. Authentication methods

**Q16.** Which account is best for testing your users' password reset settings?

A. A standard user in the chosen group  
B. A Global Administrator  
C. A guest from another tenant  
D. A standard user outside the group

**Q17.** A user has forgotten their password. Which address takes them to the reset page?

A. https://aka.ms/sspr  
B. https://shell.azure.com  
C. https://entra.microsoft.com  
D. https://aka.ms/ssprsetup

**Q18.** Why does the reset page show a CAPTCHA?

A. To confirm the user's licence  
B. To test the new password  
C. To check that a person is using it  
D. To choose the page's language

**Q19.** An admin must set up self-service password reset. Which role does the module list as its prerequisite?

A. Reports Reader  
B. Groups Administrator  
C. Billing Administrator  
D. Authentication Policy Administrator

**Q20.** You require just one method, and a user wants to reset with the Microsoft Authenticator app. What can they use?

A. A code from the app  
B. Neither, as the app isn't allowed  
C. A notification from the app  
D. Either a code or a notification

## Answer key

1. **C.** Resetting a forgotten password needs P1 or P2. P1 is the lower of the two.
2. **D.** Changing a known password works on any edition. Resetting a forgotten one is what needs a paid licence.
3. **A.** Selected limits it to members of a security group. All opens it to everyone, None turns it off, and resource groups hold Azure resources.
4. **C.** It's off for users until you turn it on.
5. **B.** All covers every user. Selected would still limit it to a group.
6. **D.** Users must register at least the number of methods you require.
7. **B.** Administrator accounts always need two methods, whatever you set for other users.
8. **D.** Security questions are never available to administrator accounts.
9. **C.** If you're locked out of your work account, you couldn't read a code sent there.
10. **B.** Fraudulent SMS messages are possible. The app's notification or code is preferred as the main method.
11. **D.** Writeback sends the new password to on-premises AD.
12. **C.** Cloud sync handles disconnected domains and can run alongside Entra Connect. The others don't write passwords back.
13. **A.** Notifications has options for users and for admins.
14. **B.** Registration also sets how often users reconfirm their details.
15. **B.** Customization takes a help desk email address or web address.
16. **A.** Admins follow stricter rules, so they don't show what users see. Users outside the group can't use the feature.
17. **A.** The ssprsetup address is for registering methods. The others open Cloud Shell and the admin center.
18. **C.** It keeps bots out. The browser's settings decide the language.
19. **D.** This role can manage the feature's settings. The others can't.
20. **A.** With one method required, only the code works. With two required, the app can use a code or a notification. This comes from the [main docs page](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks).

## Watch out

- The module says Microsoft 365 Apps for business supports password writeback. The [licensing page](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing) says writeback needs Entra ID P1, P2 or Microsoft 365 Business Premium.
- The module says to switch the setting to Enabled for a full rollout. Its own list of values is None, Selected and All, so choose All.
