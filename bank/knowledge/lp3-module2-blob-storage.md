# AZ-104 — Module 10: Configure Azure Blob Storage

Learning path: AZ-104 storage  
Source: `configure-blob-storage`, units 2 to 8  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Blob containers](https://learn.microsoft.com/en-us/training/modules/configure-blob-storage/3-create-blob-containers)
- [Access tiers](https://learn.microsoft.com/en-us/training/modules/configure-blob-storage/4-create-blob-access-tiers)
- [Lifecycle rules](https://learn.microsoft.com/en-us/training/modules/configure-blob-storage/5-add-blob-lifecycle-management-rules)
- [Object replication](https://learn.microsoft.com/en-us/training/modules/configure-blob-storage/6-determine-blob-object-replication)
- [Manage blobs](https://learn.microsoft.com/en-us/training/modules/configure-blob-storage/7-upload-blobs)
- [Access tiers, main docs](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview)
- [Object replication, main docs](https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview)

## Questions

**Q1.** Which blob container name is valid?

A. web-images-01  
B. -webimages  
C. Web-Images  
D. wi

**Q2.** Anonymous visitors must be able to read blobs and list everything in the container. Which access level should you set?

A. Blob  
B. Account  
C. Container  
D. Private

**Q3.** A container's access level is Blob, but anonymous users are still refused. What is the most likely cause?

A. The container name has a hyphen in it  
B. The blobs are in the Cool tier  
C. Anonymous access is disabled on the account  
D. Blob versioning is enabled on the account

**Q4.** You create a container and change no settings. Who can read its blobs anonymously?

A. Anyone using HTTPS  
B. No one  
C. Anyone in the same region  
D. Anyone with the address

**Q5.** An app keeps adding lines to the end of a log file. Which blob type fits best?

A. Append blob  
B. Block blob  
C. Archive blob  
D. Page blob

**Q6.** Which blob type suits frequent random reads and writes, such as virtual machine disks?

A. Page blob  
B. Append blob  
C. Block blob  
D. Cold blob

**Q7.** You uploaded a file as a block blob, but it should be a page blob. What should you do?

A. Change its tier to Hot  
B. Move it to another container  
C. Change its type in Properties  
D. Upload it again as a page blob

**Q8.** Data is rarely read but must open immediately when needed. It will be kept for 45 days. Which tier fits best?

A. Archive  
B. Cool  
C. Hot  
D. Cold

**Q9.** What is the minimum storage period for the Cold tier before early deletion charges stop applying?

A. 180 days  
B. 90 days  
C. 60 days  
D. 30 days

**Q10.** Legal records must be kept for seven years at the lowest storage cost. Waiting hours to read them is fine. Which tier fits?

A. Hot  
B. Cool  
C. Cold  
D. Archive

**Q11.** You delete a blob after it has spent 60 days in the Archive tier. What happens?

A. Nothing extra is charged  
B. The blob moves to the Cool tier  
C. The delete request is refused  
D. You pay an early deletion charge

**Q12.** An app must read a blob that is in the Archive tier. What has to happen first?

A. The blob is rehydrated to an online tier  
B. The storage account is switched to Premium  
C. The container is made public  
D. A snapshot of the blob is taken

**Q13.** A 5 GB archived blob is needed urgently. Which rehydration priority should you choose?

A. High  
B. Standard  
C. Immediate  
D. Low

**Q14.** Blobs should move to the Cool tier automatically 30 days after they were last changed. What should you configure?

A. A resource lock  
B. An object replication policy  
C. A lifecycle management rule  
D. A stored access policy

**Q15.** Which change can a lifecycle management policy NOT make?

A. Move a blob from Hot to Cool  
B. Move a blob from Cool to Archive  
C. Move a blob from Archive to Hot  
D. Delete an old blob snapshot

**Q16.** Which feature must be enabled on both the source and destination accounts for object replication?

A. Change feed  
B. Blob versioning  
C. Soft delete  
D. Static website

**Q17.** Versioning is on for both accounts. Which other feature does object replication need on the source account?

A. Anonymous access  
B. Azure File Sync  
C. Change feed  
D. Static website

**Q18.** A source container has object replication set up. Which item is NOT copied to the destination?

A. Blob versions  
B. Blob snapshots  
C. Blob metadata  
D. Blob content

**Q19.** A storage account uses ZRS. Which blob tier can't it use?

A. Hot  
B. Cool  
C. Cold  
D. Archive

**Q20.** Tailwind must move a very large on-premises dataset to Blob Storage, but its internet link is too slow. What should it use?

A. Azure Storage Explorer  
B. The Azure portal  
C. AzCopy  
D. Azure Data Box Disk

## Answer key

1. **A.** Names are 3 to 63 characters, use lowercase letters, numbers and hyphens, and start with a letter or number.
2. **C.** Container allows read and list. Blob allows reading only, Private allows neither, and Account isn't an access level.
3. **C.** The account setting overrides the container. Tiers, hyphens and versioning don't block anonymous reads.
4. **B.** Containers are private by default.
5. **A.** Append blobs are built for adding data to the end. Archive is a tier, not a blob type.
6. **A.** Page blobs suit random access. Cold is a tier, not a blob type.
7. **D.** A blob's type can't be changed after it's created.
8. **B.** Cool has a 30-day minimum and opens at once. Cold expects 90 days, Archive takes hours, and Hot costs more to store.
9. **B.** Cool is 30 days, Cold is 90 and Archive is 180.
10. **D.** Archive is the cheapest to store but is offline, so reading takes hours.
11. **D.** Archive expects 180 days. You can delete sooner, but you pay for it.
12. **A.** Archived blobs are offline. Move or copy them to Hot, Cool or Cold first.
13. **A.** High priority can finish within an hour for blobs under 10 GB. Standard can take up to 15 hours, and the other two don't exist.
14. **C.** Lifecycle rules move or delete blobs by age. The others copy blobs, control SAS access and prevent deletion.
15. **C.** Lifecycle policies can't rehydrate archived blobs. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview).
16. **B.** Versioning is needed on both sides. Change feed is needed only on the source.
17. **C.** Object replication reads the source's change feed. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview).
18. **B.** Content, metadata and versions are copied. Snapshots aren't.
19. **D.** Archive works with LRS, GRS and RA-GRS only. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview).
20. **D.** Microsoft sends disks, you fill them and post them back. The others all upload over your internet link.

## Watch out

- The module mentions versioning for object replication but not change feed. The [object replication page](https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview) says you need change feed on the source and versioning on both accounts.
- Learn the minimum days as a set: Cool 30, Cold 90, Archive 180.
