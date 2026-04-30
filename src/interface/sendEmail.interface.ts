/* eslint-disable @typescript-eslint/no-explicit-any */
export interface SendEmailOption {
    to: string;
    subject: string;
    templateName: string;
    templateData: Record<string, any>;

}
