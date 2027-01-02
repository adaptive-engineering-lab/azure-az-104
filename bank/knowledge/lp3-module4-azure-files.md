# AZ-104 — Module 12: Configure Azure Files

Learning path: AZ-104 storage  
Source: `configure-azure-files-file-sync`, units 2 to 7  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Files compared with blobs](https://learn.microsoft.com/en-us/training/modules/configure-azure-files-file-sync/2-compare-files-to-blobs)
- [Manage file shares](https://learn.microsoft.com/en-us/training/modules/configure-azure-files-file-sync/3-manage-file-shares)
- [Snapshots](https://learn.microsoft.com/en-us/training/modules/configure-azure-files-file-sync/4-create-file-share-snapshots)
- [Soft delete](https://learn.microsoft.com/en-us/training/modules/configure-azure-files-file-sync/5-implement-file-sync)
- [Azure File Sync](https://learn.microsoft.com/en-us/training/modules/configure-azure-files-file-sync/7-deploy-azure-file-sync)
- [Soft delete, main docs](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion)
- [Server endpoints, main docs](https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-server-endpoint-create)

## Questions

**Q1.** An on-premises app saves files to a mapped network drive. It must move to Azure with minimal changes. Which service fits?

A. Blob Storage  
B. Queue Storage  
C. Azure Files  
D. Table Storage

**Q2.** Staff can't mount an Azure file share over SMB from the office. Which outbound port should you check first?

A. 22  
B. 443  
C. 445  
D. 3389

**Q3.** Windows servers need SMB and Linux servers need NFS. How should you set up Azure Files?

A. Use a blob container for the Linux servers  
B. Create separate SMB and NFS shares  
C. Use one NFS share for everyone  
D. Enable both protocols on one share

**Q4.** Which storage account type holds premium file shares?

A. Premium page blobs  
B. BlobStorage  
C. General-purpose v2  
D. FileStorage

**Q5.** How are premium file shares billed?

A. By the number of files  
B. Only by the data you read  
C. By the number of users  
D. By the capacity you provision

**Q6.** A file share will be used as a low-cost online archive. Which tier fits?

A. Premium  
B. Cool  
C. Hot  
D. Transaction optimized

**Q7.** Staff sign in with on-premises AD DS accounts and need access to an SMB share. Each person should have only the access they need. What should you use?

A. Identity-based authentication  
B. Anonymous public access  
C. The storage account access key  
D. One SAS token for everyone

**Q8.** Why shouldn't you give users the storage account key to reach a file share?

A. It works only with NFS  
B. It expires after a day  
C. It can't open large files  
D. It gives full control

**Q9.** What is the maximum number of snapshots for one Azure file share?

A. 200  
B. 100  
C. 50  
D. 365

**Q10.** You have 10 incremental snapshots of a share and only need to restore the latest state. Which snapshots must you keep?

A. All 10  
B. Only the first  
C. The first and the last  
D. Only the most recent

**Q11.** A file share has 12 snapshots. You try to delete the share and keep the snapshots. What happens?

A. The snapshots stay for 180 days  
B. The snapshots move to Blob Storage  
C. The snapshots become new shares  
D. The snapshots are deleted too

**Q12.** One spreadsheet in a file share was overwritten this morning. The share itself is fine. How do you get the old version back?

A. Change the share's access tier  
B. Restore it from a share snapshot  
C. Regenerate the access keys  
D. Undelete it with share soft delete

**Q13.** Someone deleted an entire file share yesterday. Soft delete was on with a 14-day retention period. What should you do?

A. Create a snapshot of the share  
B. Wait for Azure File Sync to rebuild it  
C. Undelete the share  
D. Ask for a storage failover

**Q14.** Where do you turn on soft delete for Azure file shares?

A. On the storage account  
B. On the subscription  
C. On each folder  
D. On each file

**Q15.** Which retention period can you set for file share soft delete?

A. 1 to 30 days  
B. 1 to 365 days  
C. 7 to 90 days  
D. 30 to 180 days

**Q16.** Branch servers are running out of disk space. Recently used files should stay local and older ones should move to Azure Files. What should you enable?

A. The Cool tier on the file share  
B. Zone-redundant storage  
C. Cloud tiering in Azure File Sync  
D. Soft delete on the file share

**Q17.** In Azure File Sync, what is a cloud endpoint?

A. An Azure file share  
B. The File Sync agent  
C. A blob container  
D. A folder on a Windows server

**Q18.** How many cloud endpoints can one sync group have?

A. 1  
B. 100  
C. 50  
D. 2

**Q19.** You're adding a Windows Server to Azure File Sync. What must you install on it?

A. Microsoft Entra Connect  
B. The Azure File Sync agent  
C. Azure Storage Explorer  
D. AzCopy

**Q20.** Which file system must a server endpoint's volume use?

A. ReFS  
B. FAT32  
C. NTFS  
D. exFAT

## Answer key

1. **C.** Azure Files gives you a normal file share. The app would need rewriting to use the others.
2. **C.** SMB uses port 445, and many internet providers block it. 22 is SSH, 443 is HTTPS and 3389 is Remote Desktop.
3. **B.** One share can't use both protocols. Both shares can live in the same storage account.
4. **D.** Premium shares use FileStorage accounts. Standard shares use general-purpose v2.
5. **D.** You pay for what you reserve. The standard tiers in the module are pay-as-you-go.
6. **B.** Cool is the cheapest to store and stays online. Premium and transaction optimized are for busy workloads.
7. **A.** It lets you give permissions to each person through Azure RBAC roles. A shared key or token can't do that.
8. **D.** The key skips the normal access restrictions, so anyone who has it can do anything.
9. **A.** At 200 you must delete an old one before taking another. 365 is the longest soft delete period in days.
10. **D.** Snapshots save just the changes, but the latest one has all you need to restore.
11. **D.** Snapshots belong to the share and can't outlive it.
12. **B.** Snapshots can restore a single file. Soft delete for Azure Files brings back whole shares.
13. **C.** The share can be recovered until the retention period ends. You can't take a snapshot of a deleted share.
14. **A.** It's an account-level setting and applies to all file shares in that account.
15. **B.** The range is 1 to 365 days.
16. **C.** Cloud tiering keeps recently used files on the server. The others don't free up local disk space.
17. **A.** The cloud side is the Azure file share. A folder on a registered server is a server endpoint.
18. **A.** Each sync group has a single cloud endpoint. It can have up to 50 server endpoints.
19. **B.** The agent handles the syncing. Storage Explorer and AzCopy copy files by hand, and Entra Connect syncs identities.
20. **C.** Azure File Sync supports NTFS volumes only.

## Watch out

- The module says soft delete lets you recover deleted files. It protects whole file shares, as the [soft delete page](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion) explains. Use snapshots to restore a single file.
- The module says a server endpoint can't be on the system volume. The [server endpoint page](https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-server-endpoint-create) says it can, but cloud tiering won't work there.
