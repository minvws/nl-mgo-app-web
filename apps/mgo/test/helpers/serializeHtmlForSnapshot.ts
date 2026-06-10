function stripClassAttributes(root: ParentNode): void {
    root.querySelectorAll('*').forEach((element) => {
        element.removeAttribute('class');
    });
}

function formatAttributes(element: Element): string {
    return Array.from(element.attributes)
        .filter((attribute) => attribute.name !== 'class')
        .map((attribute) => `${attribute.name}="${attribute.value}"`)
        .join(' ');
}

function formatElement(element: Element, indent: number): string {
    const spaces = '  '.repeat(indent);
    const tagName = element.tagName.toLowerCase();
    const attributes = formatAttributes(element);
    const openTag = attributes ? `<${tagName} ${attributes}>` : `<${tagName}>`;
    const childNodes = Array.from(element.childNodes);

    if (childNodes.length === 0) {
        return `${spaces}${openTag}</${tagName}>\n`;
    }

    if (childNodes.length === 1 && childNodes[0].nodeType === Node.TEXT_NODE) {
        const text = childNodes[0].textContent?.trim() ?? '';
        return `${spaces}${openTag}${text}</${tagName}>\n`;
    }

    const children = childNodes
        .map((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent?.trim();
                return text ? `${spaces}  ${text}\n` : '';
            }

            if (node.nodeType === Node.ELEMENT_NODE) {
                return formatElement(node as Element, indent + 1);
            }

            return '';
        })
        .join('');

    return `${spaces}${openTag}\n${children}${spaces}</${tagName}>\n`;
}

export function serializeHtmlForSnapshot(container: HTMLElement): string {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = container.innerHTML;
    stripClassAttributes(wrapper);

    return Array.from(wrapper.childNodes)
        .flatMap((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                return formatElement(node as Element, 0);
            }

            return [];
        })
        .join('')
        .trimEnd();
}
