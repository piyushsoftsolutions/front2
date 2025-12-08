// Temporary file - this contains the new handleLoadTemplate function to replace the old one

  const handleLoadTemplate = (docType: string) => {
    setSelectedDocType(docType);
    const key = `print-template-${docType}`;
    const saved = localStorage.getItem(key);
    
    if (saved) {
      setCurrentTemplate(JSON.parse(saved));
    } else {
      // For bank-cheque and rtgs-form, auto-load custom template
      if (docType === 'bank-cheque' || docType === 'rtgs-form') {
        const customTemplate = { 
          ...defaultTemplate, 
          documentType: docType,
          template: 'custom'
        };
        setCurrentTemplate(customTemplate);
        
        // Auto-load the templates
        setTimeout(() => {
          // Trigger the loadCompleteExample which already handles these doc types
          const tempDocType = selectedDocType;
          // Call loadCompleteExample indirectly by simulating state
          if (docType === 'bank-cheque' || docType === 'rtgs-form') {
            // The loadCompleteExample will now work since selectedDocType is set
            setTimeout(() => loadCompleteExample(), 200);
          }
        }, 100);
      } else {
        setCurrentTemplate({ ...defaultTemplate, documentType: docType });
      }
    }
  };
