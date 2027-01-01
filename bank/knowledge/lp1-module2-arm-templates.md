# AZ-104 — Module 2: Deploy Azure infrastructure by using JSON ARM templates

Learning path: AZ-104 prerequisites  
Source: `create-azure-resource-manager-template-vs-code`, units 1 to 5  
Format: 20 questions, A×5, B×5, C×5, D×5. One correct answer each.

Sources:
- [Explore ARM template structure](https://learn.microsoft.com/en-us/training/modules/create-azure-resource-manager-template-vs-code/2-explore-template-structure)
- [Exercise: create and deploy a template](https://learn.microsoft.com/en-us/training/modules/create-azure-resource-manager-template-vs-code/3-exercise-create-and-deploy-template)
- [Add parameters and outputs](https://learn.microsoft.com/en-us/training/modules/create-azure-resource-manager-template-vs-code/4-add-flexibility-arm-template)
- [Exercise: parameters and outputs](https://learn.microsoft.com/en-us/training/modules/create-azure-resource-manager-template-vs-code/5-exercise-parameters-output)

## Questions

**Q1.** Contoso wants to describe its Azure resources in a file and let Azure work out the steps to create them. Which approach is this?

A. Imperative syntax in a Bash script  
B. Manual configuration in the Azure portal  
C. Declarative syntax in an ARM template  
D. Imperative syntax in a PowerShell script

**Q2.** Fabrikam deploys the same unchanged ARM template to RG1 a second time. What should it expect?

A. The resources stay in the same state  
B. A duplicate set of resources is created  
C. The deployment fails because they exist  
D. The resources are deleted and recreated

**Q3.** You're writing the smallest valid ARM template. Which set of elements is required?

A. $schema, parameters and resources  
B. contentVersion, variables and outputs  
C. $schema, apiProfile and functions  
D. $schema, contentVersion and resources

**Q4.** You must add a storage account to a template. Which value belongs in the resource's `type` property?

A. `storageAccounts/Microsoft.Storage`  
B. `Microsoft.Storage/storageAccounts`  
C. `Microsoft.StorageAccounts/storage`  
D. `Microsoft.Resources/storageV2`

**Q5.** Northwind uses Azure CLI to deploy `azuredeploy.json` to a resource group. Which command does Microsoft recommend?

A. `az deployment group create`  
B. `az group deployment create`  
C. `az group create`  
D. `az group template deploy`

**Q6.** An admin prefers Azure PowerShell. Which cmdlet deploys a template to a resource group?

A. `New-AzResourceGroup`  
B. `Set-AzDefault`  
C. `New-AzResourceGroupDeployment`  
D. `Connect-AzAccount`

**Q7.** Tailwind uses one template for dev, test and production, but each needs a different storage SKU. What should you add?

A. An output for the SKU  
B. A parameter for the SKU  
C. A hardcoded SKU per resource  
D. A new contentVersion for each SKU

**Q8.** A template needs an administrator password as a parameter. Which parameter type should you use?

A. string  
B. object  
C. array  
D. secureString

**Q9.** A template must accept several secrets together in one JSON object. Which parameter type fits?

A. object  
B. secureString  
C. array  
D. secureObject

**Q10.** A parameter must accept only `Standard_LRS`, `Standard_GRS` or `Standard_ZRS`. Which property enforces this?

A. `defaultValue`  
B. `allowedValues`  
C. `metadata`  
D. `maxLength`

**Q11.** `storageSKU` allows only a fixed list of SKUs. Someone deploys with `storageSKU=Basic`, which isn't on the list. What happens?

A. The deployment fails validation  
B. The default SKU is used instead  
C. The nearest allowed SKU is used  
D. It deploys and shows a warning

**Q12.** `storageSKU` has the default value `Standard_LRS`. You deploy without giving a value for it. What is used?

A. No SKU, so the property is left blank  
B. The SKU from the previous deployment  
C. `Standard_LRS`, the default value  
D. The first SKU offered in the region

**Q13.** Which expression sets a resource's name from a parameter called `storageName`?

A. `"[variables('storageName')]"`  
B. `"[parameters('storageName')]"`  
C. `"[outputs('storageName')]"`  
D. `"{parameters.storageName}"`

**Q14.** After deployment, your team needs the storage account's primary endpoints returned automatically. Which section should you use?

A. parameters  
B. variables  
C. functions  
D. outputs

**Q15.** An output must show the live endpoints of a deployed storage account. Which function reads its runtime state?

A. `parameters()`  
B. `resourceGroup()`  
C. `reference()`  
D. `variables()`

**Q16.** A storage account must always be created in the same region as its resource group. What should `location` be?

A. `"[resourceGroup().location]"`  
B. `"[reference().location]"`  
C. `"[subscription().region]"`  
D. `"resourceGroup.location"`

**Q17.** A template defines several resources that don't depend on each other. How does Resource Manager deploy them?

A. Always one at a time, top to bottom  
B. In alphabetical order by name  
C. In the order set by contentVersion  
D. In parallel where possible

**Q18.** Contoso's template has grown too large to manage. What does the module suggest?

A. Raise the parameter limit above 256  
B. Move every resource into outputs  
C. Split it into smaller linked templates  
D. Remove the contentVersion element

**Q19.** A new team has never used infrastructure as code on Azure. Which language does Microsoft recommend they start with?

A. Bicep  
B. JSON ARM templates  
C. Bash  
D. YAML

**Q20.** You want to see the output values from a deployment you ran last week. Where in the Azure portal should you look?

A. The storage account's access keys  
B. The resource group's deployment history  
C. The subscription's billing page  
D. The resource group's tags

## Answer key

1. **C.** ARM templates state what you want, not the steps. Scripts spell out each step, and portal work isn't code at all.
2. **A.** Templates are idempotent, so an unchanged template changes nothing. It doesn't duplicate, fail or rebuild.
3. **D.** Those three are required. Parameters, variables, functions, outputs and apiProfile are all optional.
4. **B.** The pattern is resource provider, then resource type. The others reverse it or use the wrong names.
5. **A.** This is the current command. `az group deployment create` is the old form, `az group create` only makes a resource group, and the last isn't in the module.
6. **C.** The others create a resource group, set a default resource group, and sign you in.
7. **B.** Parameters take values at deployment time. Outputs return values afterwards, hardcoding removes flexibility, and contentVersion only labels the template.
8. **D.** Secure types can't be read back after deployment. The other types don't protect the value.
9. **D.** secureObject is for sensitive data in a JSON object. secureString holds a single string, and object and array aren't protected.
10. **B.** allowedValues restricts the choices. defaultValue is only a fallback, metadata describes, and maxLength limits size.
11. **A.** A value outside the list is rejected. The default applies only when no value is given, and Azure doesn't swap in another.
12. **C.** The default applies when nothing is supplied. Azure doesn't leave it blank or look elsewhere.
13. **B.** Template expressions sit in square brackets and call the parameters function. The others use the wrong function or syntax.
14. **D.** Outputs returns values after a successful deployment. Parameters are inputs, and variables and functions simplify the template itself.
15. **C.** reference gets the resource's runtime state. The others read inputs, resource group details and values set in the template.
16. **A.** This reads the region from the target resource group. The others aren't the expression the module uses, and the last is plain text with no brackets.
17. **D.** Resource Manager works out the order and runs in parallel where it can. Name order and contentVersion play no part.
18. **C.** Smaller templates can be linked and deployed through a main one. 256 parameters is a fixed limit, outputs can't hold resources, and contentVersion is required.
19. **A.** The module recommends Bicep for newcomers, as it's simpler to write than JSON. Bash and YAML aren't what it recommends.
20. **B.** Deployment history shows each deployment with its parameters and outputs. Keys, billing and tags don't hold them.

## Watch out

The module's exercise says storage account names can include hyphens. The [storage account overview](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview) says otherwise: 3 to 24 characters, lowercase letters and numbers only. Go with the overview, in the lab and in the exam.
