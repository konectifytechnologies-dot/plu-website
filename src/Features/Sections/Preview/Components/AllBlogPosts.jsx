import { useState } from 'react';
import { Calendar, User, Clock, ArrowRight, Folder, Tag, Search } from 'lucide-react';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import TextElement from './text-element';
import MediaComponent from '../../Components/MediaComponent';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import HoverBtn from '@/components/ui/hoverbtn';
import { updateTextElement } from '@/lib/utilFns';
import ClickSubsection from './ClickSubsection';
import PostCategories from '@/Features/Apps/Blog/Components/PostCategories';
import PostCategoryList from '../Variants/Blogposts/PostCategoryList';



export default function AllBlogPosts({section}) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, siteid } = params?.state;
    const isMobile = mediaquery === 'mobile'
    const { styles, mobileStyles } = section;
    const elements = section.section_elements || [];
    const title = elements.find((el) => el.data.title === 'blog-title')
    const paragraph = elements.find((el) => el.data.title === 'paragraph');
    const categoryTitle = elements.find((el) => el.data.title === 'categories-title')
    const searchTitle = elements.find((el) => el.data.title === 'search-title')
    const categoryList = elements.find((el) => el.data.title === 'categories-list')
    const template = section.section_subsections[0] ?? null;
    const postCategory = template.section_elements.find(element => element.data.type === 'category') || null;
    const postTitle = template.section_elements.find(element => element.data.type === 'title');
    const snippet = template.section_elements.find(element => element.data.type === 'snippet');
    const date = template.section_elements?.find(element => element.data.type === 'date');
    const media = template.section_elements?.find(element => element.type === 'media');
    const button = template.section_elements.find(element => element.type === 'button');

    const {data:posts, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_ARTICLES', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/articles/${siteid}`)
            return data;
        }
    });

    const isLong = posts?.data?.length >= 1;
    const url = '/api/delete/post'; 
const sectionStyles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    padding: '40px 20px',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  innerWrapper: {
    maxWidth: '1200px',
    margin: '0 auto'
  },

  
  layoutGrid: {
    display:'flex',
    //flexWrap:'wrap',
    flexDirection: isMobile  ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
    alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
    gap:isMobile  ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
  },

  mainContent: {
    flex: '1 1 750px',
    display:'grid',
    gridTemplateColumns: `repeat(${isMobile  ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
    gap: isMobile  ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
  },

  sidebar: {
    flex: '1 1 280px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  
 
  articleBody: {
    padding: '24px',
    flex: '2 1 300px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  
  
  articleFooter: {
    marginTop: '24px',
    paddingTop: '16px',
    borderTop: '1px solid #f3f4f6',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    color: '#6b7280'
  },
  widgetCard: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
  },
 
  
  categoryList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  
  
};



  

  return (
    <div style={sectionStyles.container}>
      <div style={sectionStyles.innerWrapper}>
        <div>
            <TextElement element={title} />
            <TextElement element={paragraph} />
        </div>

        <div style={sectionStyles.layoutGrid}>
            {posts && <main style={sectionStyles.mainContent}>
            {posts.data.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center text-gray-500 border border-gray-200">
                No articles found matching your criteria.
              </div>
            ) : (
              posts.data.map((post) => {
                const { bg_color, opacity, imgurl, alignItems, borderRadius, paddingBlock, paddingInline } = template.styles
                const cardHeight = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '45vh';
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')

                const image = {
                    id: media.id,
                    content: null,
                    section_id: template.id,
                    mobileStyles: media.mobileStyles,
                    styles: media.styles,
                    type: 'media',
                    data: { url: post.picture, alt: `${post.title + 'Article Cover Picture'}`, filetype: media.data.filetype }
                }

                const postStyles = {
                    display: 'flex',
                    background: bg_color,
                    paddingBlock : isMobile ? (template.mobileStyles.paddingBlock ?? '0') + 'px' : (template.styles.paddingBlock + '0') + 'px',
                    paddingInline : isMobile ? (template.mobileStyles.paddingInline ?? '0') + 'px' : (template.styles.paddingInline ?? '0') + 'px',
                    flexDirection:isMobile  ? template.mobileStyles.flexDirection ?? 'column' : template.styles.flexDirection ?? 'column',
                    justifyContent:isMobile  ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    gap:isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    alignItems : isMobile ? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center',
                    height: 'auto',
                    maxHeight: cardHeight,
                    minHeight: cardHeight,
                    [border] : `${borderWidth}  solid`,
                    borderColor,
                    borderRadius:  isMobile ? (template.mobileStyles.borderRadius ?? '0') + 'px' : (template.styles.borderRadius ?? '0') + 'px',
                }

                return(
                <ClickSubsection key={post.id} id={section.id} subsectionid={template.id}>
                <article style={postStyles} >
                  {media && post.picture && <MediaComponent element={image} mainsection={section.id} />}
                  <div className="p-6">
                    <div>
                      {postCategory && <div className="flex items-center gap-2 mb-2">
                        <TextElement mainsection={section.id} element={updateTextElement(postCategory, post.category)} />
                      </div>}
                      
                      {postTitle && <TextElement mainsection={section.id} element={updateTextElement(postTitle, post.title)} /> }
                      
                     {snippet && <TextElement mainsection={section.id} element={updateTextElement(snippet, post.snippet)} />}
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <div>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {date && <TextElement mainsection={section.id} element={updateTextElement(date, post.created_at)} />}
                        </span>
                      </div>
                      
                      {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                    </div>
                  </div>
                </article>
                </ClickSubsection>
                )
              })
            )}
          </main>}
          
        

          {/* Right Column: Sidebar (4 Cols) */}
          <aside style={sectionStyles.sidebar}>
            <div style={sectionStyles.widgetCard}>
              <TextElement element={searchTitle} />
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>

            {/* Categories Widget */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex w-full items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                <Folder className="w-4 h-4 text-indigo-600" />
                <TextElement element={categoryTitle} />
              </div>

              {categoryList && <PostCategoryList element={categoryList} />}
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}