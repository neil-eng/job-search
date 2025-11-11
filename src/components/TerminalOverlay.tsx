const TerminalOverlay = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-4">
      <div className="relative bg-muted/30 backdrop-blur-sm border border-border rounded-lg p-3 overflow-hidden font-mono">
        {/* Status bar */}
        <div className="flex items-center justify-between mb-2 border-b border-border pb-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <p className="text-xs text-blue-400">SYSTEM ONLINE</p>
          </div>
          <p className="text-xs text-muted-foreground">JOB_ID: 98274-A</p>
        </div>

        <p className="text-sm text-foreground mb-2 tracking-tight">
          <span className="text-blue-400">/</span> JOB SEARCH INITIALIZED
        </p>

        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center">
            <div className="text-blue-400 mr-2">01</div>
            <span>Fetching latest job listings...</span>
          </div>
          <div className="flex items-center">
            <div className="text-blue-400 mr-2">02</div>
            <span>Matching roles to your skill profile...</span>
          </div>
          <div className="flex items-center">
            <div className="text-blue-400 mr-2">03</div>
            <span>3 opportunities found in your region.</span>
          </div>
          <div className="flex items-center">
            <div className="text-blue-400 mr-2">04</div>
            <span>Preparing recommendations...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalOverlay;
