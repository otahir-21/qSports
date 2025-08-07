// Email validation utility with comprehensive domain checking

// Common typos and their corrections
const commonTypos = {
    'gmai.com': 'gmail.com',
    'gmial.com': 'gmail.com',
    'gmail.co': 'gmail.com',
    'gmail.cm': 'gmail.com',
    'gmaol.com': 'gmail.com',
    'hotmial.com': 'hotmail.com',
    'hotmai.com': 'hotmail.com',
    'hotmil.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
    'outlokc.com': 'outlook.com',
    'yahooo.com': 'yahoo.com',
    'yaho.com': 'yahoo.com',
    'yahool.com': 'yahoo.com',
    'iclod.com': 'icloud.com',
    'icluod.com': 'icloud.com',
    'icoud.com': 'icloud.com'
};

// List of blocked/restricted email domains
const blockedEmailDomains = [
    // Add blocked domains here if needed
    // 'tempmail.com',
    // '10minutemail.com',
    // 'guerrillamail.com'
];

// List of valid email domains (legitimate email providers only)
const validEmailDomains = [
    // Google
    'gmail.com', 'googlemail.com',
    
    // Microsoft
    'hotmail.com', 'outlook.com', 'live.com', 'msn.com', 'hotmail.co.uk', 'live.co.uk',
    
    // Yahoo
    'yahoo.com', 'yahoo.co.uk', 'yahoo.ca', 'yahoo.au', 'yahoo.in', 'yahoo.fr', 'yahoo.de',
    'yahoo.co.in', 'yahoo.com.au', 'yahoo.es', 'yahoo.it', 'yahoo.com.mx', 'yahoo.com.br',
    
    // Apple
    'icloud.com', 'me.com', 'mac.com',
    
    // Other major providers
    'aol.com', 'protonmail.com', 'proton.me', 'zoho.com', 'yandex.com', 'yandex.ru',
    'mail.ru', 'rambler.ru', 'inbox.ru', 'mailinator.com',
    
    // Privacy-focused providers
    'tutanota.com', 'tutanota.de', 'mailbox.org', 'posteo.de', 'startmail.com',
    'hushmail.com', 'countermail.com',
    
    // Regional providers
    'mail.com', 'gmx.com', 'gmx.de', 'web.de', 'freenet.de', 't-online.de',
    'rediffmail.com', 'sify.com', 'vsnl.net', 'indiatimes.com',
    'sina.com', 'sina.cn', 'qq.com', '163.com', '126.com', 'sohu.com',
    'naver.com', 'daum.net', 'hanmail.net',
    
    // UAE and Middle East specific
    'emirates.net.ae', 'eim.ae', 'etisalat.ae', 'du.ae', 'maktoob.com',
    
    // Business/Professional
    'fastmail.com', 'rocketmail.com', 'email.com', 'games.com',
    
    // Educational (common patterns)
    'student.', 'alumni.', 'staff.', 'faculty.',
    
    // Country-specific major providers
    'btinternet.com', 'virginmedia.com', 'sky.com', 'talktalk.net', // UK
    'orange.fr', 'laposte.net', 'free.fr', 'sfr.fr', // France
    'libero.it', 'virgilio.it', 'tiscali.it', // Italy
    'arcor.de', 'alice.de', 'vodafone.de', // Germany
    'uol.com.br', 'bol.com.br', 'terra.com.br', // Brazil
    'rogers.com', 'shaw.ca', 'sympatico.ca', // Canada
    'bigpond.com', 'optusnet.com.au', 'iinet.net.au' // Australia
];



/**
 * Validates email format and domain
 * @param {string} email - Email address to validate
 * @returns {object} - Validation result with isValid boolean and error message
 */
export const validateEmail = (email) => {
    // Check if email is provided
    if (!email || email.trim().length === 0) {
        return {
            isValid: false,
            error: "Email is required"
        };
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Basic format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
        return {
            isValid: false,
            error: "Please enter a valid email format (example@domain.com)"
        };
    }

    // Check for spaces
    if (email.includes(' ')) {
        return {
            isValid: false,
            error: "Email address cannot contain spaces"
        };
    }

    // Extract domain from email
    const emailParts = trimmedEmail.split('@');
    if (emailParts.length !== 2) {
        return {
            isValid: false,
            error: "Invalid email format"
        };
    }

    const domain = emailParts[1];
    const domainParts = domain.split('.');

    // Check if domain has at least 2 parts (domain.extension)
    if (domainParts.length < 2) {
        return {
            isValid: false,
            error: "Invalid domain format"
        };
    }

    // Check for common typos first
    if (commonTypos[domain]) {
        return {
            isValid: false,
            error: `Did you mean "${emailParts[0]}@${commonTypos[domain]}"? Please correct the email domain.`
        };
    }

    // Check if domain is in blocked list
    const isBlockedDomain = blockedEmailDomains.some(blockedDomain => 
        domain === blockedDomain || domain.endsWith('.' + blockedDomain)
    );

    if (isBlockedDomain) {
        return {
            isValid: false,
            error: `"${domain}" is not a recognized email provider. Please use a valid email provider like Gmail, Hotmail, Yahoo, Outlook, etc.`
        };
    }

    // Check if domain is in our valid list
    const isValidDomain = validEmailDomains.some(validDomain => 
        domain === validDomain || domain.endsWith('.' + validDomain)
    );

    // If not in valid domains list, reject the email
    if (!isValidDomain) {
        return {
            isValid: false,
            error: `"${domain}" is not a recognized email provider. Please use a valid email provider like Gmail, Hotmail, Yahoo, Outlook, etc.`
        };
    }

    // Additional checks
    if (domain.startsWith('.') || domain.endsWith('.')) {
        return {
            isValid: false,
            error: "Invalid domain format"
        };
    }

    if (emailParts[0].length < 1) {
        return {
            isValid: false,
            error: "Email username cannot be empty"
        };
    }

    // All validations passed
    return {
        isValid: true,
        error: null
    };
};

/**
 * Quick email validation for basic checks
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid, false if invalid
 */
export const isValidEmail = (email) => {
    return validateEmail(email).isValid;
};

/**
 * Get suggested email domains for autocomplete
 * @returns {array} - Array of popular email domains
 */
export const getPopularEmailDomains = () => {
    return [
        'gmail.com',
        'hotmail.com',
        'outlook.com',
        'yahoo.com',
        'icloud.com',
        'aol.com',
        'protonmail.com'
    ];
};

/**
 * Get suggestion for a potentially misspelled domain
 * @param {string} domain - Domain to check for typos
 * @returns {string|null} - Suggested correction or null if no suggestion
 */
export const getSuggestionForDomain = (domain) => {
    return commonTypos[domain.toLowerCase()] || null;
};

/**
 * Check if an email has a common typo
 * @param {string} email - Email to check
 * @returns {object} - Object with hasTypo boolean and suggestion string
 */
export const checkForEmailTypo = (email) => {
    if (!email || !email.includes('@')) {
        return { hasTypo: false, suggestion: null };
    }
    
    const domain = email.split('@')[1]?.toLowerCase();
    const suggestion = getSuggestionForDomain(domain);
    
    return {
        hasTypo: !!suggestion,
        suggestion: suggestion ? email.split('@')[0] + '@' + suggestion : null
    };
}; 