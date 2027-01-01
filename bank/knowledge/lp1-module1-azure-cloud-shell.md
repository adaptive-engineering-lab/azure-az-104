# AZ-104 — Module 1: Introduction to Azure Cloud Shell

Learning path: AZ-104 prerequisites  
Source: `intro-to-azure-cloud-shell`, units 1 to 4, plus the Cloud Shell overview  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Introduction to Azure Cloud Shell](https://learn.microsoft.com/en-us/training/modules/intro-to-azure-cloud-shell/)
- [What is Azure Cloud Shell?](https://learn.microsoft.com/en-us/azure/cloud-shell/overview)

## Questions

**Q1.** A Contoso admin is away from her work laptop and must restart VM1. She has a borrowed laptop with a browser and may not install software. What should she use?

A. Azure CLI installed locally  
B. Azure Cloud Shell  
C. Azure PowerShell installed locally  
D. A portable script editor

**Q2.** Which two shell experiences can you choose in Cloud Shell?

A. Command Prompt and Bash  
B. PowerShell and Command Prompt  
C. Bash and Python  
D. Bash and PowerShell

**Q3.** Fabrikam wants admins to stop maintaining Azure CLI and PowerShell module versions on their own machines. Why does Cloud Shell help?

A. Microsoft manages it and keeps the tools up to date  
B. It updates the tools on each admin's laptop  
C. It locks every tool to a version the admin picks  
D. It installs a browser plug-in that patches the tools

**Q4.** After how long without interactive activity does a Cloud Shell session time out?

A. 5 minutes  
B. 10 minutes  
C. 20 minutes  
D. 60 minutes

**Q5.** An admin needs `deploy.ps1` to be available in later sessions and from other devices. Where should it be kept?

A. In the memory of the temporary host  
B. In the browser's download cache  
C. On the persisted cloud drive in Azure Files  
D. In a PowerShell variable

**Q6.** What is allocated to you when you open a Cloud Shell session?

A. A temporary host, per session and per user  
B. A permanent VM in your subscription  
C. A shared server for everyone in your tenant  
D. A container on your own computer

**Q7.** Which address opens Cloud Shell directly?

A. https://portal.shell.com  
B. https://cli.azure.com  
C. https://cloud.azure.com  
D. https://shell.azure.com

**Q8.** What does Cloud Shell cost?

A. The host is billed per minute and storage is free  
B. The host is free and regular storage charges apply  
C. Both the host and storage are always billed per hour  
D. A fixed monthly licence is needed for each admin

**Q9.** Northwind has a script that must run unattended for three hours with no interaction. Why is Cloud Shell a poor choice?

A. It cannot run PowerShell scripts  
B. It cannot reach Azure VMs  
C. It cannot open script files  
D. The session will time out and its state will be lost

**Q10.** A task requires `sudo` to install system software. What does the module advise?

A. Use Cloud Shell and switch to PowerShell  
B. Use another environment, such as a custom VM or container  
C. Use Cloud Shell from the Azure portal instead  
D. Use the Cloud Shell editor to grant the permission

**Q11.** In Classic mode, which command opens `temp.txt` in the Cloud Shell editor?

A. `edit temp.txt`  
B. `open temp.txt`  
C. `code temp.txt`  
D. `az edit temp.txt`

**Q12.** How are you signed in to Azure CLI and PowerShell inside Cloud Shell?

A. Automatically, using your account and its permissions  
B. With a shared administrator account  
C. With a separate Cloud Shell password  
D. Anonymously until you create a service principal

**Q13.** What is the encryption position for Cloud Shell infrastructure?

A. Double encryption at rest by default  
B. Encryption only after an admin enables it  
C. No encryption unless you use PowerShell  
D. Encryption only for files under 1 GB

**Q14.** Tailwind admins must work in several tenants at once, side by side. What limits Cloud Shell here?

A. It supports Bash only  
B. It works only from the Azure mobile app  
C. Only one instance can be used at a time  
D. It cannot sign in to more than one subscription ever

**Q15.** Which of these is an access point for Cloud Shell?

A. Windows Registry Editor  
B. Code snippets on Microsoft Learn  
C. Azure Storage Explorer's file menu  
D. The BIOS of an Azure VM

**Q16.** A session has timed out. What happens to files saved on the cloud drive?

A. They are deleted with the host  
B. They move to the admin's laptop  
C. They are archived and need a support request  
D. They persist, and you start a new session to use them

**Q17.** Which tool for infrastructure as code comes preinstalled in Cloud Shell?

A. Microsoft Word  
B. Terraform  
C. Visual Studio (full IDE)  
D. SQL Server Management Studio

**Q18.** What permissions does your account have on the Linux shell itself?

A. Root user  
B. Subscription Owner on the host  
C. Global Administrator on the host  
D. A regular Linux user

**Q19.** In the Contoso scenario, a VM stops responding during a weekend visit to family. What lets the admin use his diagnostic scripts?

A. Opening Cloud Shell and mounting the Azure file share holding them  
B. Asking developers to email the scripts to the VM  
C. Waiting for the VM to recover and signing in remotely  
D. Installing his workstation image on the family laptop

**Q20.** What does Azure Cloud Shell need on the device you are using?

A. The Azure CLI  
B. The Az PowerShell module  
C. A web browser  
D. A Linux operating system

## Answer key

1. **B.** Runs in the browser with nothing to install. A and C need installs; D cannot manage Azure.
2. **D.** These are the two shells offered. Command Prompt and Python are not shell choices.
3. **A.** Microsoft maintains the environment. It does not patch your laptop, pin versions for you or add plug-ins.
4. **C.** The timeout is 20 minutes. The other values are wrong.
5. **C.** The file share persists. The host, cache and variables are not dependable storage.
6. **A.** The host is temporary. It is not permanent, shared across the tenant or local.
7. **D.** The direct link is shell.azure.com. The others are not Cloud Shell links.
8. **B.** The machine is free and storage is charged. There is no per-minute, hourly or licence fee for the host.
9. **D.** Long unattended work hits the timeout. Cloud Shell can run scripts, reach VMs and open files.
10. **B.** Admin rights call for another environment. Switching shell, entry point or editor adds no rights.
11. **C.** `code` opens the editor in Classic mode. The others are not the editor command.
12. **A.** Authentication is automatic. No shared account, extra password or service principal is required.
13. **A.** It is on by default. No setting, shell choice or file size changes that.
14. **C.** One instance at a time. Both shells are supported, and it is not limited to mobile or one subscription forever.
15. **B.** Learn code snippets can open it. The other options are not access points.
16. **D.** Files persist. They are not deleted, moved to your laptop or archived.
17. **B.** Terraform is preconfigured. The others are desktop applications.
18. **D.** You are a regular Linux user. Azure roles do not make you root.
19. **A.** This is the module's approach. The VM is unresponsive, and nothing needs installing.
20. **C.** Only a browser is needed. The tools and shell are provided in the cloud.
