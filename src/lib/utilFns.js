import { format } from "date-fns";
export function abbreviateString(str) { 
    // Split the string into words using a regular expression to handle multiple spaces
    const words = str.split(/\s+/);
  
    // Map each word to its first character and join them together
    const abbreviation = words.map(word => word[0]).join('');
  
    // Return the abbreviation in uppercase
    return abbreviation.toUpperCase();
}

export function extractGoogleMapsUrl(input) {
    if (!input) return '';

    input = input.trim();

    // If it's already a URL, return it
    if (/^https?:\/\//i.test(input)) {
        return input;
    }

    // Try to parse as HTML
    const doc = new DOMParser().parseFromString(input, 'text/html');
    const iframe = doc.querySelector('iframe');

    return iframe?.getAttribute('src') || '';
}

export const cloneSectionElement = (element, defaultImg, newSectionId, shopId, index) => {
  const newData = (() => {
    switch (element.type) {
      case 'button':
        return {
          ...element.data,
          text: 'Click Me', // reset or customize
          link: '#', // reset or customize
          redirect_to: 'page',
          variant: element.data?.variant || 'button',
        };
      case 'text':
        return {
          ...element.data,
          text: element.data?.style === 'p' ? 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since' : 'This is a Title', // clear existing
          style: element.data?.style || 'p',
        };
      case 'media':
        return {
          ...element.data,
          url: defaultImg ? defaultImg : 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/placeholder.jpg', // replace image
          type: 'image',
        };
        
      default:
        return element.data || {};
    }
  })();

  return {
    ...structuredClone(element),
    content: element.type === 'content' ?  '<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since</p>' : null,
    shop_id: shopId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    position: index + 1,
    data: newData,
  };
};

export const toInt = (v) => {
    const n = parseInt(v ?? "0", 10);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
};

export const cloneSubsection = (originalSubsection, defaultImg, title, sectionId, shopId, pageId, nextOrderNumber) => {
    const img = defaultImg ? defaultImg : 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/placeholder.jpg'
  // Deep clone the subsection to avoid reference issues
    const newStyles = {
        ...originalSubsection.styles,
        imgurl: 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/placeholder.jpg'
    }
  const newSubsection = {
    ...structuredClone(originalSubsection), // modern deep clone
    section_id: sectionId,
    shop_id: shopId,
    page_id: pageId,
    styles:newStyles,
    //section_type_id:originalSubsection
    order_number: nextOrderNumber,
    name:title + '-' +  nextOrderNumber, // or use something like `Slider ${nextOrderNumber}`
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    section_elements: [], // we'll populate below
  };
  
  // Deep clone and transform each section_element
 newSubsection.section_elements = originalSubsection.section_elements.map((el, index) =>
    cloneSectionElement(el, img, newSubsection.id, shopId, index)
  );
 

  return newSubsection;
};

export function formatKenyanPhoneNumber(phone) {
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '');

  // Strip leading 0 and prepend 254
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.slice(1);
  } 
  // If user passed a 9-digit local number without leading 0 (e.g. 712345678)
  else if (cleaned.length === 9) {
    cleaned = '254' + cleaned;
  }

  return cleaned;
}

 export const convertdate = (date)=> {
    if(date.length < 1){
      return ""
    }
    const dateObj = new Date(date);
    const mysqlDateTime = format(dateObj, "yyyy-MM-dd HH:mm:ss");
    return mysqlDateTime
  }

export function generateCommunicationLink({title = '',message = '',phoneNumber,label}) {
  const commLabel = label.toLowerCase()
  switch (commLabel) {
    case 'whatsapp': {
      const formattedPhone = formatKenyanPhoneNumber(phoneNumber);
      // Format text with bold title (*Title*) if title exists
      const fullText = title ? `*${title.trim()}*\n\n${message.trim()}` : message.trim();
      const encodedText = encodeURIComponent(fullText);

      return `https://wa.me/${formattedPhone}?text=${encodedText}`;
    }

    case 'email': {
      const encodedSubject = encodeURIComponent(title.trim());
      const encodedBody = encodeURIComponent(message.trim());

      return `mailto:${phoneNumber.trim()}?subject=${encodedSubject}&body=${encodedBody}`;
    }

    case 'telephone': {
      const formattedPhone = formatKenyanPhoneNumber(phoneNumber);

      return `tel:+${formattedPhone}`;
    }

    default: {
      const _exhaustiveCheck = commLabel;
      throw new Error(`Unsupported label: ${_exhaustiveCheck}`);
    }
  }
}

export function parseYouTubeSharedLink(url) {
        try {
            const parsedUrl = new URL(url);
            const hostname = parsedUrl.hostname;
            const pathname = parsedUrl.pathname;

            if((hostname === 'www.youtube.com' || hostname === 'youtube.com') && pathname.startsWith('/embed/')){
                const videoId = pathname.split('/embed/')[1];
                const data =  {
                    embedUrl:url,
                    thumbnailUrl:`https://img.youtube.com/vi/${videoId}/hqdefault.jp`,
                    code:0
                }
                return data;
            }


            // Check if it's a youtu.be short link
            if (hostname === "youtu.be") {
                const videoId = parsedUrl.pathname.replace("/", "");

                const embedUrl = `https://www.youtube.com/embed/${videoId}`;
                const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                return {embedUrl, thumbnailUrl, code:0}
            }
            
            // Fallback: not a youtu.be link
            
        } catch (error) {
            //console.error("Invalid YouTube URL", error);
            return {error:'Invalid You Tube URL', code:3};
        }
}

export const normalizeColor = (color) => {
    if (color.startsWith("#")) {
      return color.toUpperCase()
    } else  {
      return "#" + color.toUpperCase()
    }
   
}

export const trimColorString = (color, maxLength = 20) => {
    if (color.length <= maxLength) return color
    return `${color.slice(0, maxLength - 3)}...`
}

export const hslToHex = (h, s, l) => {
    l /= 100
    const a = (s * Math.min(l, 1 - l)) / 100
    const f = (n) => {
      const k = (n + h / 30) % 12
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0")
    }
    return `#${f(0)}${f(8)}${f(4)}`
}

export const hexToHsl = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    if (!result) return [0, 0, 0]
  
    let r = parseInt(result[1], 16) / 255
    let g = parseInt(result[2], 16) / 255
    let b = parseInt(result[3], 16) / 255
  
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    let s = 0
    let l = (max + min) / 2
  
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }
  
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

export function ensureRgba(color, opacityFallback = 0.6) {
  if (!color) return `rgba(0,0,0,${opacityFallback})`;
  const c = color.trim().toLowerCase();
  if (c.startsWith('rgba(') || c.startsWith('hsla(')) return color;
  if (c.startsWith('rgb(') || c.startsWith('hsl(')) {
    // inject alpha if missing (simple case: treat as rgb)
    try {
      const nums = c
        .slice(c.indexOf('(') + 1, c.indexOf(')'))
        .split(',')
        .map(v => v.trim());
      if (nums.length === 3) {
        const [r, g, b] = nums;
        return `rgba(${r}, ${g}, ${b}, ${opacityFallback})`;
      }
    } catch {}
    return color; // fallback
  }
  // hex → rgba
  const rgb = hexToRgbTuple(c);
  if (!rgb) return `rgba(0,0,0,${opacityFallback})`;
  const [r, g, b, a] = rgb;
  const alpha = typeof a === 'number' ? a / 255 : opacityFallback;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const hexToRgb = (hex) => {
    const cleaned = hex.replace("#", "");

    const bigint = parseInt(cleaned, 16);

    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    };
};

export const rgbToRgba = ({ r, g, b }, alpha = 1) =>
    `rgba(${r}, ${g}, ${b}, ${alpha})`;

function hexToRgbTuple(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(ch => ch + ch).join('');
  if (h.length === 4) h = h.split('').map(ch => ch + ch).join(''); // #rgba
  if (h.length !== 6 && h.length !== 8) return null;
  const n = parseInt(h, 16);
  const r = (n >> (h.length === 8 ? 24 : 16)) & 255;
  const g = (n >> (h.length === 8 ? 16 : 8)) & 255;
  const b = (n >> (h.length === 8 ? 8 : 0)) & 255;
  const a = h.length === 8 ? (n & 255) : undefined;
  return [r, g, b, a];
}

export function rgbToHex([r, g, b]) {
  return (
    "#" +
    [r, g, b]
      .map(x => x.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function formatWhatsappNumber(phone, defaultCountryCode = "254") {
  if (!phone) return null;

  // Remove all characters that are not digits
  let clean = phone.replace(/\D/g, "");

  if (!clean) return null;

  // If number starts with 0 -> replace 0 with country code
  if (clean.startsWith("0")) {
    return defaultCountryCode + clean.substring(1);
  }

  // If number already starts with the country code
  if (clean.startsWith(defaultCountryCode)) {
    return clean;
  }

  // If number starts with 7 (Kenyan mobile) -> add country code
  if (/^7\d{8}$/.test(clean)) {
    return defaultCountryCode + clean;
  }

  // If number length looks valid (10–12 digits), assume correct
  if (clean.length >= 10 && clean.length <= 12) {
    return clean;
  }

  // Otherwise invalid
  return null;
}

export const hexToRgba = (hex, opacity = 1) => {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export function parseMailtoUrl(mailtoStr) {
  if (!mailtoStr || !mailtoStr.startsWith("mailto:")) {
    return { email: "", subject: "" };
  }

  // Remove the 'mailto:' prefix
  const pathAndQuery = mailtoStr.replace(/^mailto:/, "");

  // Separate email from query parameters (e.g. ?subject=...)
  const [emailPart, queryPart] = pathAndQuery.split("?");

  let subject = "";
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    subject = params.get("subject") || "";
  }

  return {
    email: decodeURIComponent(emailPart || ""),
    subject: subject,
  };
}

export function registerFonts(fonts) {

  // Avoid duplicate injection
  if (document.getElementById("dynamic-fonts")) {
    return;
  }

  const styleTag = document.createElement("style");

  styleTag.id = "dynamic-fonts";

  const fontFaces = fonts.map((font) => {

    return `
      @font-face {
        font-family: '${font.font_name}';
        src: local('${font.font_name}'),
             url('${font.font_path}');
        font-display: swap;
      }
    `;
  }).join("\n");

  styleTag.innerHTML = fontFaces;

  document.head.appendChild(styleTag);
}

export function updateTextElement(element, newText) {
    return {
      ...element,
      data: {
        ...element.data,
        text: newText
      }
    };
}

export function updateTextList(element, list) {
    return {
      ...element,
      data: {
        ...element.data,
        list
      }
    };
}

export function getResponsiveStyleValue(isDesktop,desktopValue,mobileValue, desktopFallback, mobileFallback) {
    if (isDesktop) {
      return desktopValue != null ? `${desktopValue}` : `${desktopFallback}`;
    } else {
      return mobileValue != null ? `${mobileValue}` : `${mobileFallback}`;
    }
}

export function hexToHslString(hex) {
  if (!hex) return "";

  // Remove #
  hex = hex.replace("#", "");

  // Expand shorthand (#abc → #aabbcc)
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }

  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  let l = (max + min) / 2;

  if (delta !== 0) {
    s =
      l > 0.5
        ? delta / (2 - max - min)
        : delta / (max + min);

    switch (max) {
      case r:
        h = (g - b) / delta + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / delta + 2;
        break;
      case b:
        h = (r - g) / delta + 4;
        break;
    }

    h *= 60;
  }

  h = Math.round(h);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `${h} ${s}% ${l}%`;
}

export function getMostViewedPage(data = []) {
  if (!Array.isArray(data) || data.length === 0) return null;

  return data.reduce((max, item) =>
    item.views > max.visits ? item : max
  );
}

export function extractGoogleId(script){
    const code = script.match(/(G|GTM)-[A-Z0-9]+/i);
    const googleID = code ? code[0] : false
    if(!googleID){
        return {error:'The script you provided is invalid, please enter a valid Google analytics script', code:3}
    }
    const isValid = /^(G|GTM)-[A-Z0-9]{6,10}$/i.test(googleID)
    if(isValid){
        return googleID
    }
    return null
}

export function slugify(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .normalize('NFD')                 // Normalize accented characters
      .replace(/[\u0300-\u036f]/g, '')  // Remove diacritics
      .replace(/[^a-z0-9\s-]/g, '')     // Remove non-alphanumeric chars (except spaces and hyphens)
      .replace(/\s+/g, '-')             // Replace spaces with hyphens
      .replace(/-+/g, '-');             // Collapse multiple hyphens
}