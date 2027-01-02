# AZ-104 — Module 9: Configure storage accounts

Learning path: AZ-104 storage  
Source: `configure-storage-accounts`, units 2 to 7  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Implement Azure Storage](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/2-implement-azure-storage)
- [Storage services](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/3-explore-azure-storage-services)
- [Account types](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/4-determine-storage-account-kinds)
- [Replication strategies](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/5-determine-replication-strategies)
- [Access storage](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/6-access-storage)
- [Secure storage endpoints](https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/7-secure-storage-endpoints)
- [Storage account overview (naming rules)](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview)

## Questions

**Q1.** Contoso stores test data that it can easily recreate. It wants the lowest-cost redundancy. Which option fits?

A. ZRS  
B. LRS  
C. GZRS  
D. GRS

**Q2.** Data must stay in one region and remain available if an availability zone fails. Which option fits?

A. RA-GRS  
B. LRS  
C. GRS  
D. ZRS

**Q3.** An app must read from the secondary region at any time, even with no failover. Zone redundancy isn't needed. What is the cheapest fit?

A. RA-GRS  
B. ZRS  
C. RA-GZRS  
D. GRS

**Q4.** Fabrikam needs protection from both a zone failure and a regional outage, plus read access to the secondary region. Which option fits?

A. RA-GRS  
B. ZRS  
C. RA-GZRS  
D. GZRS

**Q5.** How does GRS copy data to the secondary region?

A. Once a day  
B. Synchronously  
C. Only during a failover  
D. Asynchronously

**Q6.** An account uses GRS and no failover has happened. Can an app read data from the secondary region?

A. Yes, with the secondary access key  
B. Yes, at any time  
C. Yes, but only blobs  
D. No, not until a failover

**Q7.** With GZRS, which redundancy is used inside the secondary region?

A. ZRS  
B. GRS  
C. LRS  
D. None

**Q8.** Which storage account name is valid?

A. cd  
B. contosodata01  
C. contoso_data  
D. Contoso-Data-01

**Q9.** You have a Standard storage account and now need Premium performance. What should you do?

A. Create a Premium account and copy the data  
B. Change the performance tier in Configuration  
C. Switch the access tier to Hot  
D. Change the redundancy to ZRS

**Q10.** Linux servers need to mount an Azure file share over NFS. Which account type should you create?

A. Premium page blobs  
B. Premium block blobs  
C. Premium file shares  
D. Standard general-purpose v2

**Q11.** An app handles many small objects and needs consistently low latency for block blobs. Which account type fits?

A. Premium file shares  
B. Premium page blobs  
C. Standard general-purpose v2  
D. Premium block blobs

**Q12.** Which redundancy options do Premium storage accounts support?

A. LRS and ZRS  
B. GRS and GZRS  
C. All of them  
D. LRS and GRS

**Q13.** Northwind still has a general-purpose v1 account. What does Microsoft recommend?

A. Upgrade it in place to v2  
B. Delete it and restore a backup  
C. Convert it to Premium  
D. Leave it, as v1 is newer

**Q14.** After each photo upload, a message must wait until a function can make a thumbnail. Which service holds the messages?

A. Table Storage  
B. Queue Storage  
C. Blob Storage  
D. Azure Files

**Q15.** An app needs a low-cost store for structured data with keys and attributes but no fixed schema. Which service fits?

A. Azure Files  
B. Queue Storage  
C. Table Storage  
D. Blob Storage

**Q16.** The account is contosodata, the container is images and the blob is logo.png. Which address is correct?

A. blob.core.windows.net/contosodata/images/logo.png  
B. contosodata.blob.core.windows.net/images/logo.png  
C. images.blob.core.windows.net/contosodata/logo.png  
D. contosodata.file.core.windows.net/images/logo.png

**Q17.** Users should reach blobs at blobs.contoso.com. Which DNS record maps the subdomain to the storage account?

A. A  
B. MX  
C. CNAME  
D. TXT

**Q18.** VMs must reach a storage account through a private IP address in their own virtual network. What should you create?

A. A service endpoint  
B. A public IP rule  
C. A custom domain  
D. A private endpoint

**Q19.** You've added a private endpoint. The storage account must now be reachable only that way. What else should you do?

A. Disable public network access  
B. Turn on RA-GRS  
C. Regenerate the access keys  
D. Add a service endpoint

**Q20.** A partner wants to send files to Blob Storage over SFTP. Which feature must the storage account have?

A. A premium file share  
B. Hierarchical namespace  
C. A private endpoint  
D. Zone-redundant storage

## Answer key

1. **B.** LRS is the cheapest and keeps its copies in one location. The others cost more because they protect against bigger failures.
2. **D.** ZRS copies data across zones in one region. LRS doesn't protect against a zone failure, and GRS and RA-GRS copy data to a second region.
3. **A.** The RA prefix means you can read from the secondary. GRS needs a failover first, ZRS has no secondary region, and RA-GZRS adds zone redundancy you don't need.
4. **C.** GZRS covers zones and regions, and RA adds read access to the secondary.
5. **D.** The write finishes in the primary region first and is copied afterwards, so the secondary can be slightly behind.
6. **D.** Plain GRS keeps the secondary closed until a failover. The secondary access key has nothing to do with the secondary region.
7. **C.** The primary uses zone redundancy. In the secondary region, data is always kept with LRS.
8. **B.** Names are 3 to 24 characters, with lowercase letters and numbers only. The others use capitals, hyphens or underscores, or are too short.
9. **A.** You can't convert Standard to Premium or back. Access tier and redundancy are different settings.
10. **C.** The module recommends premium file shares when you need NFS. The blob account types don't hold file shares.
11. **D.** Premium block blob accounts use SSDs and suit high transaction rates. Page blobs are for disks.
12. **A.** Premium accounts stay within one region, so the geo-redundant options aren't offered.
13. **A.** Legacy accounts can be upgraded in place to general-purpose v2.
14. **B.** Queues hold messages for later processing. The photos themselves would go in Blob Storage.
15. **C.** Table Storage is a schemaless key and attribute store.
16. **B.** The account name comes first, then the blob service, then container and blob. The `file` address is for Azure Files.
17. **C.** A CNAME points one name at another, here the account's blob endpoint.
18. **D.** Private endpoints bring the service into your network with a private IP. Service endpoints still use the storage account's public endpoint.
19. **A.** A private endpoint doesn't close the public one by itself.
20. **B.** SFTP for Blob Storage needs a hierarchical namespace.

## Watch out

- The module says virtual networks must be in the same region or paired region as the storage account. The [network security page](https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security) says cross-region service endpoints (`Microsoft.Storage.Global`) reach accounts in any region.
- GRS and RA-GRS keep the same copies. The difference is that RA-GRS lets you read the secondary without a failover.
