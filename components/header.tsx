"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import UserGuide from "@/components/dialogs/user-guide"
import ScientificBasis from "@/components/dialogs/scientific-basis"
import HistoryRecords from "@/components/dialogs/history-records"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState<'guide' | 'science' | 'history' | null>(null)

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SRI</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900">SRI Calculator</h1>
                <p className="text-xs text-gray-500">性压抑指数计算</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setDialogOpen('guide')}
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                用户指南
              </button>
              <button
                onClick={() => setDialogOpen('science')}
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                科学依据
              </button>
              <button
                onClick={() => setDialogOpen('history')}
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                历史记录
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => { setDialogOpen('guide'); setIsOpen(false); }}
                className="block w-full text-left text-gray-600 hover:text-gray-900 text-sm py-2"
              >
                用户指南
              </button>
              <button
                onClick={() => { setDialogOpen('science'); setIsOpen(false); }}
                className="block w-full text-left text-gray-600 hover:text-gray-900 text-sm py-2"
              >
                科学依据
              </button>
              <button
                onClick={() => { setDialogOpen('history'); setIsOpen(false); }}
                className="block w-full text-left text-gray-600 hover:text-gray-900 text-sm py-2"
              >
                历史记录
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Dialogs */}
      <Dialog open={dialogOpen === 'guide'} onOpenChange={() => setDialogOpen(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>用户指南</DialogTitle>
          </DialogHeader>
          <UserGuide />
        </DialogContent>
      </Dialog>

      <Dialog open={dialogOpen === 'science'} onOpenChange={() => setDialogOpen(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>科学依据</DialogTitle>
          </DialogHeader>
          <ScientificBasis />
        </DialogContent>
      </Dialog>

      <Dialog open={dialogOpen === 'history'} onOpenChange={() => setDialogOpen(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>历史记录</DialogTitle>
          </DialogHeader>
          <HistoryRecords />
        </DialogContent>
      </Dialog>
    </>
  )
}
