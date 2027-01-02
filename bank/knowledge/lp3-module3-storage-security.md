# AZ-104 — Module 11: Configure Azure Storage security

Learning path: AZ-104 storage  
Source: `configure-storage-security`, units 2 to 7  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Security strategies](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/2-review-strategies)
- [Shared access signatures](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/3-create-shared-access-signatures)
- [URI and SAS parameters](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/4-identify-uri-sas-parameters)
- [Storage encryption](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/5-determine-storage-service-encryption)
- [Customer-managed keys](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/6-create-customer-managed-keys)
- [Best practices](https://learn.microsoft.com/en-us/training/modules/configure-storage-security/7-apply-best-practices)
- [SAS overview, main docs](https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview)
- [Customer-managed keys, main docs](https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview)

## Questions

**Q1.** You need a SAS secured with Microsoft Entra credentials, not the account key. Which type should you create?

A. Service SAS  
B. Anonymous SAS  
C. Account SAS  
D. User delegation SAS

**Q2.** One SAS must give access to both Blob Storage and Queue Storage in the same account. Which type fits?

A. Account SAS  
B. Stored access policy  
C. Service SAS  
D. User delegation SAS

**Q3.** You want to be able to cancel a service SAS later without regenerating the account keys. What should you use?

A. A stored access policy  
B. A lifecycle rule  
C. A private endpoint  
D. An IP address range

**Q4.** Which type of SAS can be linked to a stored access policy?

A. User delegation SAS  
B. Account SAS  
C. Service SAS  
D. All three types

**Q5.** A SAS token contains `sp=r`. What does this part control?

A. The service version  
B. The protocol allowed  
C. The permissions granted  
D. The start time

**Q6.** Which SAS parameter sets when the token stops working?

A. `se`  
B. `sv`  
C. `st`  
D. `sr`

**Q7.** A SAS must work only from the office's public IP range. Which parameter should you set?

A. `sig`  
B. `ss`  
C. `spr`  
D. `sip`

**Q8.** What does `spr=https` do in a SAS token?

A. Encrypts the blob twice  
B. Accepts HTTPS requests only  
C. Limits access to one region  
D. Renews the token daily

**Q9.** Clients sometimes get errors in the first few minutes of a new SAS. Its start time is set to now. What is the best fix?

A. Change the SAS to an account SAS  
B. Set the start time 15 minutes later  
C. Regenerate both account keys  
D. Set the start time 15 minutes earlier

**Q10.** You must send a one-off SAS that isn't linked to a stored access policy. How do you limit the damage if it leaks?

A. Send it over HTTP  
B. Give it a short expiry time  
C. Give it full permissions  
D. Leave the expiry far in the future

**Q11.** Which encryption does Azure Storage use for data at rest?

A. 256-bit AES  
B. 512-bit RSA  
C. 128-bit DES  
D. TLS 1.2

**Q12.** A developer asks you to turn off encryption at rest on a storage account to speed it up. What is true?

A. It can't be turned off  
B. It needs a Premium account  
C. It can be turned off per container  
D. It needs the Owner role

**Q13.** Company policy says stored data must be encrypted twice, with two different keys. What should you enable?

A. Customer-managed keys  
B. Blob versioning  
C. Infrastructure encryption  
D. Secure transfer required

**Q14.** A storage account must refuse any request that isn't over a secure connection. Which setting should you enable?

A. Blob anonymous access  
B. Secure transfer required  
C. Infrastructure encryption  
D. Hierarchical namespace

**Q15.** Fabrikam must create, rotate and disable its own storage encryption keys. What should it use?

A. Platform-managed keys  
B. A shared access signature  
C. Customer-managed keys  
D. Storage account access keys

**Q16.** A storage account uses a customer-managed key in Azure Key Vault. What does it use to sign in to the vault?

A. A SAS token  
B. An account access key  
C. A guest user account  
D. A managed identity

**Q17.** Which two settings must a key vault have before it can hold customer-managed keys for Azure Storage?

A. Anonymous access and HTTPS  
B. Versioning and change feed  
C. Geo-redundancy and soft delete  
D. Soft delete and purge protection

**Q18.** All requests to a storage account must be authorised through Microsoft Entra ID. What should you do?

A. Regenerate both access keys  
B. Disable Shared Key access  
C. Enable anonymous access  
D. Create a new account SAS

**Q19.** Uploaded blobs must be scanned for malware automatically. Which service should you enable?

A. Azure Policy  
B. Microsoft Defender for Storage  
C. Storage Insights  
D. Storage Analytics

**Q20.** Why does each storage account have two access keys?

A. So each region has its own key  
B. So one can read and the other can write  
C. So you can replace one while using the other  
D. So one encrypts and the other decrypts

## Answer key

1. **D.** Only the user delegation SAS uses Entra credentials. Service and account SAS are signed with the account key, and there's no anonymous SAS.
2. **A.** An account SAS can cover several services. A service SAS covers one, and a stored access policy isn't a SAS.
3. **A.** Change or delete the policy and every SAS tied to it is affected. The others don't cancel a SAS.
4. **C.** Only a service SAS supports stored access policies. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview).
5. **C.** `sp` is permissions, and `r` means read. Start time is `st`, protocol is `spr` and version is `sv`.
6. **A.** `se` is the expiry time. `st` is the start, `sr` is the resource and `sv` is the version.
7. **D.** `sip` is the IP range. `spr` is the protocol, `sig` is the signature and `ss` is the service.
8. **B.** It sets the allowed protocol, which helps stop a token being intercepted.
9. **D.** Clocks on different machines differ slightly. Start in the past, or leave the start time out.
10. **B.** A short life limits how long an attacker can use it. Grant only the permissions needed, and always use HTTPS.
11. **A.** Data at rest uses 256-bit AES. TLS protects data while it's moving.
12. **A.** Encryption at rest is always on, and it doesn't slow the account down.
13. **C.** Infrastructure encryption adds a second layer. Customer-managed keys change who controls the key, not the number of layers.
14. **B.** It rejects insecure requests. Infrastructure encryption is about data at rest.
15. **C.** Customer-managed keys put you in control. Azure looks after platform-managed keys, and access keys and SAS grant access rather than encrypt.
16. **D.** The managed identity is given permission to use the key. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview).
17. **D.** They stop the key being lost for good. This comes from the [main docs page](https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview).
18. **B.** Turning off Shared Key stops account keys being used. New keys or an account SAS would still rely on them.
19. **B.** Defender for Storage looks for active threats. Storage Insights and Storage Analytics monitor and log.
20. **C.** Move your apps to one key, then regenerate the other. Both keys give full access.

## Watch out

- The module says the key vault and storage account must be in the same region for customer-managed keys. The [customer-managed keys page](https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview) says they can be in different regions, subscriptions and tenants.
- The module says a user delegation SAS works with Blob Storage and Data Lake Storage. The [SAS overview](https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview) now also lists queues, tables and Azure Files.
