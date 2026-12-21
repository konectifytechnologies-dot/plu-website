import { useState, useEffect } from 'react';
import {
  MoreVertical,
  Edit2,
  EyeOff,
  Eye,
  Copy,
  Trash,
  FolderPlus,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  FileText
} from 'lucide-react';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { Skeleton } from '@/components/ui/skeleton';
import RenamePageModal from './RenamePage';
import AddPageDropdown from './AddPageDropdown';
import HidePageModal from './HidePageModal';
import DeletePage from './DeletePage';
import DuplicatePage from './DuplicatePage';
import { Separator } from '@/components/ui/separator';
import Rearaange from "@/components/Form/Reaarange";
import AddPageDialog from './AddPageModal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


function PageRow({ page, isSubPage = false, activeMenuId, setActiveMenuId, onOpenActionModal }) {
  const params = useSnapshot(queryParamsStore);
  const {siteid, name} = params?.state
  const [expanded, setExpanded] = useState(false);
  const hasSubPages = page.sub_pages && page.sub_pages.length > 0;
  const isMenuOpen = activeMenuId === page.id;

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setActiveMenuId(isMenuOpen ? null : page.id);
  };

  const toggleExpandSubPages = (e) => {
    e.stopPropagation();
    if (hasSubPages) {
      setExpanded((prev) => !prev);
    }
  };

  return (
    <div className="w-full">
      {/* Row Container */}
      <div
        className={`group flex items-center justify-between rounded-lg border px-4 py-2 transition-all ${
          isSubPage ? 'ml-8 bg-slate-50 border-slate-200/80' : 'bg-white border-gray-200'
        } hover:border-blue-300 hover:shadow-sm`}
      >
        <div className="flex items-center gap-3">
          {/* Chevron expand trigger for subpages */}
          {hasSubPages ? (
            <button
              onClick={toggleExpandSubPages}
              className="p-1 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 focus:outline-none transition-colors"
              title={expanded ? "Collapse subpages" : "Expand subpages"}
            >
              {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <FileText size={16} className="text-gray-400" />
          )}

          {/* Title & Path */}
          <div>
            <div className="flex items-center gap-2">
              <span
                onClick={hasSubPages ? toggleExpandSubPages : undefined}
                className={`font-medium text-gray-800 text-sm ${hasSubPages ? 'cursor-pointer hover:text-blue-600' : ''}`}
              >
                {page.name}
              </span>
              {!page.display && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 border border-amber-200">
                  <EyeOff size={12} /> Hidden
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">{page.slug}</span>
          </div>
        </div>
          <DropdownMenu >
              <DropdownMenuTrigger asChild>
                <button
                  onClick={toggleDropdown}
                  className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Page options"
                >
                  <MoreVertical size={16} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                  side="right"
                  align="start"
                  className="min-w-56 rounded-lg"
              >
                   <DropdownMenuItem asChild >
                      <Link
                        to={`/editor?siteid=${siteid}&page=${page.id}&name=${name}&pagename=${page.title}`}
                        rel="noopener noreferrer"
                        onClick={() => setActiveMenuId(null)}
                        className="flex items-center gap-2 px-4 py-2 font-figtree text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                      >
                          <ExternalLink size={14} /> Customize Page
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onOpenActionModal('rename', page);
                        }}
                        className="flex w-full items-center gap-2 font-figtree px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                      >
                        <Edit2 size={14} /> Rename Page
                      </button>
                    </DropdownMenuItem>
                   {page.type === 'main_page' && (<DropdownMenuItem asChild>
                        <button
                          onClick={() => {
                            setActiveMenuId(null);
                            onOpenActionModal('add_dropdown', page);
                          }}
                          className="flex w-full items-center gap-2 font-figtree px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        >
                          <FolderPlus size={14} /> Add Dropdown
                        </button>
             
                    </DropdownMenuItem>)}
                    <DropdownMenuItem asChild>
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onOpenActionModal('hide', page);
                        }}
                        className="flex w-full items-center gap-2 font-figtree px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                      >
                        {!page.display ? <Eye size={14} /> : <EyeOff size={14} />}
                        {!page.display ? 'Show Page' : 'Hide Page'}
                      </button>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <button
                          onClick={() => {
                            setActiveMenuId(null);
                            onOpenActionModal('duplicate', page);
                          }}
                          className="flex w-full items-center gap-2 font-figtree px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        >
                          <Copy size={14} /> Duplicate Page
                        </button>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              onOpenActionModal('delete', page);
                            }}
                            className="flex w-full items-center gap-2 font-figtree px-4 py-2 text-left text-xs font-medium text-destructive hover:bg-gray-50 hover:text-red-600"
                          >
                            <Trash  size={14} /> Delete Page
                          </button>
                    </DropdownMenuItem>
              </DropdownMenuContent>
          </DropdownMenu>
      </div>

      {/* Render Subpages only when explicitly expanded for this specific page */}
      {hasSubPages && expanded && (
        <div className="mt-2 space-y-2">
          {page.sub_pages.map((subPage) => (
            <PageRow
              key={subPage.id}
              page={subPage}
              isSubPage={true}
              activeMenuId={activeMenuId}
              setActiveMenuId={setActiveMenuId}
              onOpenActionModal={onOpenActionModal}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// --- Main Page List Component ---
export default function ListPages() {
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state
    const [list, setList] = useState([])
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [activeModal, setActiveModal] = useState({ type: null, page: null });
  const url = `/api/v2/pages/reorder/${siteid}`;

    const { data:pages, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'null', id:siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/pages/${siteid}?type=main_page&for=null`)
            return data;
        },
        enabled: !!siteid
    });

  const handleOpenActionModal = (type, page) => {
    setActiveModal({ type, page });
  };

  const handleCloseModal = () => {
    setActiveModal({ type: null, page: null });
  };

  useEffect(() => {
          if (pages) {
              const list = pages.map(item => {
                  return { id: item.id, name: item.name }
              })
              setList(list);
          }
      }, [pages]);


  return (
    <div className='h-screen' onClick={() => setActiveMenuId(null)}>
      <div className='py-2'>
        <AddPageDialog />
        <Separator className="my-2" />
          <Rearaange
            list={list}
            component="button"
            fullwidth={true}
            setList={setList}
            url={url}
            query={['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'null', id:siteid }]}
            title="Re-Arrange Pages"
          />
      </div>
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        
        <div>
          <h2 className="text-xl font-bold text-gray-900">Site Pages</h2>
          <p className="text-xs text-gray-500 mt-1">Manage site structure, page names, and navigation visibility.</p>
        </div>
      </div>
      {isLoading && (
        <div className='grid grid-cols-1 gap-2'>
            {Array(5)
            .fill(0)
            .map((_, index) => (
                <Skeleton key={index} className="h-18 w-full rounded-lg border px-4 py-3 " />
            ))}
        </div>
      )}
      {/* Pages Container */}
      {pages && <div className="space-y-3">
        {pages.map((page) => (
          <PageRow
            key={page.id}
            page={page}
            activeMenuId={activeMenuId}
            setActiveMenuId={setActiveMenuId}
            onOpenActionModal={handleOpenActionModal}
          />
        ))}
      </div>}

      {/* Action Modals */}
      {activeModal.type === 'rename' && (
        <RenamePageModal
          page={activeModal.page}
          onClose={handleCloseModal}
          //onRename={handleRename}
        /> 
      )}

      {activeModal.type === 'add_dropdown' && (
        <AddPageDropdown
          parentPage={activeModal.page}
          onClose={handleCloseModal}
        />
      )}

      {activeModal.type === 'hide' && (
        <HidePageModal
          page={activeModal.page}
          onClose={handleCloseModal}
        />
      )}
      {activeModal.type === 'duplicate' && (
        <DuplicatePage
          page={activeModal.page}
          onClose={handleCloseModal}
        />
      )}
      {activeModal.type === 'delete' && (
        <DeletePage
          page={activeModal.page}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}