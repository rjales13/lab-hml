import { useTranslations } from 'next-intl';
import { iFechamentoEntradaServico } from '@/models/fechamento';
import { currencyFormatter } from '@/lib/utils/currencyFormatter';

interface iFechamentoServicoRowProps {
  servico: iFechamentoEntradaServico;
}

export const ServicoRow = ({ servico }: iFechamentoServicoRowProps) => {
  const t = useTranslations('fechamentoDashboard');
  const repeticao = servico.repeticao > 0 ? `${servico.repeticao}%` : '------';
  const desconto =
    servico.desconto > 0
      ? `-${currencyFormatter.format(servico.desconto / 100)}`
      : '------';

  return (
    <div className="mb-3 rounded-lg bg-gray-50 px-4 py-2">
      <div className="grid grid-cols-7 gap-3 text-xs wrap-break-word">
        <div>
          <span className="block text-gray-400">{t('date')}</span>
          <span className="text-gray-600">{servico.data}</span>
        </div>
        <div>
          <span className="block text-gray-400">{t('service')}</span>
          <span className="text-gray-600">{servico.nome}</span>
        </div>
        <div>
          <span className="block text-gray-400">{t('quantity')}</span>
          <span className="text-gray-600">{servico.quantidade}</span>
        </div>
        <div>
          <span className="block text-gray-400">{t('value')}</span>
          <span className="text-gray-600">
            {currencyFormatter.format(servico.valor / 100)}
          </span>
        </div>
        <div>
          <span className="block text-gray-400">{t('repetition')}</span>
          <span className="text-gray-600">{repeticao}</span>
        </div>
        <div>
          <span className="block text-gray-400">{t('discount')}</span>
          <span className="text-gray-500">{desconto}</span>
        </div>
        <div>
          <span className="block text-gray-400">{t('subtotal')}</span>
          <span className="font-medium text-gray-700">
            {currencyFormatter.format(servico.total)}
          </span>
        </div>
      </div>
    </div>
  );
};
