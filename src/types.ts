export type TemplateId = 'amazon-us-review'|'shopee-id-review'|'youtube-comments'|'reddit-thread'|'trustpilot-review'|'x-feed'|'blog-comments'|'custom-html-template';
export type ReviewItem = { id:string; author:string; handle:string; rating:number; title:string; date:string; body:string; verified:boolean; helpful:number; likes:number; replies:ReviewItem[]; image?:string; variation?:string; response?:string; role?:string; score?:number; time?:string; heart?:boolean; extra?:string };
export type Template = { id:TemplateId; name:string; description:string };
export type Project = { name:string; templateId:TemplateId; productTitle:string; productImage:string; averageRating:number; totalRatings:number; comments:ReviewItem[]; prompt:string; ratingDistribution:number[]; persona:string; tone:string; dateFrom:string; dateTo:string; customHtml:string; customCss:string; customSelector:string };
export type AppState = { project:Project; templates:Template[]; apiKey:string; model:string };
