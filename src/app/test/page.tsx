export default function TestPage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-primary">CSS Test Page</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-2">Card 1</h2>
            <p className="text-muted-foreground">This is a test card with proper styling.</p>
          </div>
          
          <div className="bg-secondary p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-2">Card 2</h2>
            <p className="text-secondary-foreground">Secondary card styling.</p>
          </div>
          
          <div className="bg-accent p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-2">Card 3</h2>
            <p className="text-accent-foreground">Accent card styling.</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Primary Button
          </button>
          
          <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/80 transition-colors">
            Secondary Button
          </button>
          
          <button className="border border-border px-4 py-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors">
            Outline Button
          </button>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Glass Card</h2>
          <p className="text-muted-foreground">This should have glassmorphism effect.</p>
        </div>
        
        <div className="gradient-text text-3xl font-bold">
          Gradient Text Test
        </div>
      </div>
    </div>
  )
}

