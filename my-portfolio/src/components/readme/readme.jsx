export default function ReadmeConteudo({ markdown = "" }) {
    if (!markdown) return null;

    return (
        <div
            className="wrap-break-word text-neutral-300 text-[15px] md:text-[16px] leading-[1.8]
            [&_h1]:text-2xl md:[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-white [&_h1]:tracking-tight [&_h1]:mt-8 [&_h1]:mb-4 [&_h1]:pb-2.5 [&_h1]:border-b [&_h1]:border-white/10
            [&_h2]:text-xl md:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:tracking-tight [&_h2]:mt-8 [&_h2]:mb-3.5 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-white/10
            [&_h3]:text-lg md:[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-2.5 [&_h3]:leading-snug
            [&_h4]:text-base [&_h4]:font-semibold [&_h4]:text-white [&_h4]:mt-5 [&_h4]:mb-2
            [&_p]:mb-4
            [&_strong]:font-semibold [&_strong]:text-white
            [&_em]:italic
            [&_a]:font-medium [&_a]:text-[#6ea0e0] hover:[&_a]:text-[#93bcf0] [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors
            [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-1.5
            [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:space-y-1.5
            [&_li]:marker:text-neutral-500
            [&_blockquote]:border-l-2 [&_blockquote]:border-white/20 [&_blockquote]:pl-4 [&_blockquote]:my-5 [&_blockquote]:text-neutral-400 [&_blockquote]:italic
            [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em] [&_:not(pre)>code]:bg-[#151515] [&_:not(pre)>code]:text-neutral-200 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:rounded [&_:not(pre)>code]:border [&_:not(pre)>code]:border-[#262626]
            [&_pre]:bg-[#0e0e0e] [&_pre]:border [&_pre]:border-[#222222] [&_pre]:text-neutral-200 [&_pre]:p-4 [&_pre]:rounded-md [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:w-full [&_pre]:text-sm [&_pre]:leading-relaxed
            [&_hr]:my-8 [&_hr]:border-white/10
            [&_img]:my-4 [&_img]:max-w-full [&_img]:rounded-md
            [&_table]:w-full [&_table]:my-6 [&_table]:border-collapse [&_table]:text-sm
            [&_th]:text-left [&_th]:font-semibold [&_th]:text-white [&_th]:bg-[#121212] [&_th]:border [&_th]:border-[#222222] [&_th]:px-3.5 [&_th]:py-2.5
            [&_td]:border [&_td]:border-[#222222] [&_td]:px-3.5 [&_td]:py-2.5
            [&_mark]:bg-yellow-200 [&_mark]:text-black [&_mark]:px-1 [&_mark]:rounded"
            dangerouslySetInnerHTML={{ __html: markdown }}
        />
    );
}